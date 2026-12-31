<?php

namespace App\Http\Controllers;

use App\Http\Requests\CheckoutRequest;
use App\Models\Order;
use App\Models\Product;
use App\Services\CheckoutService;
use App\Services\PesepayClient;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use League\CommonMark\Environment\Environment;
use League\CommonMark\Extension\CommonMark\CommonMarkCoreExtension;
use League\CommonMark\Extension\ExternalLink\ExternalLinkExtension;
use League\CommonMark\Extension\GithubFlavoredMarkdownExtension;
use League\CommonMark\MarkdownConverter;
use RuntimeException;

class ProductController extends Controller
{
    public function __construct(private readonly CheckoutService $checkout) {}

    public function index(Request $request)
    {
        $search = trim($request->string('q')->toString());
        $sortParam = $request->string('sort')->toString();
        $sort = $this->effectiveSort($sortParam);

        // Count in the database rather than loading every product to group it
        // in PHP; only one representative image per category is needed for the
        // preview tile.
        $categories = Product::query()
            ->select('category')
            ->selectRaw('COUNT(*) as aggregate')
            ->groupBy('category')
            ->orderBy('category')
            ->pluck('aggregate', 'category');

        /*
         * Bare /store renders the category tiles (products stays null). The
         * storefront dropdown always sends the sort parameter — including
         * 'latest' — whenever the customer searches or sorts, so an explicit
         * sort (or a search) is what switches to the product grid. An absent
         * sort defaults to 'latest' via effectiveSort().
         */
        $products = null;

        if ($search !== '' || $sortParam !== '') {
            $query = Product::query();

            if ($search !== '') {
                $like = '%'.$search.'%';
                $query->where(function ($sub) use ($like) {
                    $sub->where('name', 'like', $like)
                        ->orWhere('description', 'like', $like)
                        ->orWhere('category', 'like', $like);
                });
            }

            $this->applySort($query, $sort);

            $products = $query
                ->paginate(24)
                ->withQueryString()
                ->through(fn (Product $product) => $this->productSummary($product));
        }

        return Inertia::render('Products/Index', [
            'categories' => $categories,
            'previews' => $this->categoryPreviewImages($categories->keys()),
            'products' => $products,
            'filters' => [
                'q' => $search,
                'sort' => $sort,
            ],
        ]);
    }

    public function category(Request $request, string $category)
    {
        // The category was historically stored with a typo ("High Perfomance
        // PC") and the misspelled URL is already indexed in search engines.
        // Laravel urldecodes the path segment before it reaches this method,
        // so this single comparison covers every encoding variant; send a
        // permanent redirect to the corrected category name.
        if ($category === 'High Perfomance PC') {
            return redirect()->route('products.category', ['category' => 'High Performance PC'], 301);
        }

        $search = trim($request->string('q')->toString());
        $sort = $this->effectiveSort($request->string('sort')->toString());

        $query = Product::query()->where('category', $category);

        if ($search !== '') {
            $like = '%'.$search.'%';
            $query->where(function ($sub) use ($like) {
                $sub->where('name', 'like', $like)
                    ->orWhere('description', 'like', $like);
            });
        }

        $this->applySort($query, $sort);

        $products = $query
            ->paginate(24)
            ->withQueryString()
            ->through(fn (Product $product) => $this->productSummary($product));

        if ($products->isEmpty() && $search === '') {
            abort(404);
        }

        return Inertia::render('Products/Category', [
            'products' => $products,
            'category' => $category,
            'filters' => [
                'q' => $search,
                'sort' => $sort,
            ],
        ]);
    }

    public function show(string $slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();

        $summary = $this->productSummary($product);
        $summary['description_html'] = $this->renderMarkdown((string) $product->description);

        $relatedProducts = Product::query()
            ->where('category', $product->category)
            ->where('id', '!=', $product->id)
            ->orderByRaw('CASE WHEN price IS NULL THEN 1 ELSE 0 END')
            ->latest('id')
            ->limit(4)
            ->get()
            ->map(fn (Product $related) => $this->productSummary($related))
            ->all();

        return Inertia::render('Products/Show', [
            'product' => $summary,
            'relatedProducts' => $relatedProducts,
        ]);
    }

    public function orderStatus()
    {
        return Inertia::render('Products/OrderStatus', [
            'order' => null,
            'lookup' => ['reference' => '', 'email' => ''],
            'notFound' => false,
        ]);
    }

    public function orderStatusLookup(Request $request)
    {
        $validated = $request->validate([
            'reference' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:255'],
        ]);

        $reference = trim($validated['reference']);
        $email = strtolower(trim($validated['email']));

        $order = Order::query()
            ->where(function ($q) use ($reference) {
                $q->where('reference_number', $reference)
                    ->orWhere('ulid', $reference);
            })
            ->whereRaw('LOWER(customer_email) = ?', [$email])
            ->first();

        return Inertia::render('Products/OrderStatus', [
            'order' => $order ? array_merge($this->orderSummary($order), [
                'status' => $order->status,
                'paid_at_human' => $order->paid_at?->format('F d, Y H:i'),
                'created_at_human' => $order->created_at?->format('F d, Y H:i'),
            ]) : null,
            'lookup' => ['reference' => $reference, 'email' => trim($validated['email'])],
            'notFound' => $order === null,
        ]);
    }

    /**
     * Add a line to the session cart.
     *
     * POST only. This used to also answer GET, which made it reachable from an
     * <img> tag or a link prefetcher without a CSRF token, and it incremented
     * the quantity with no upper bound.
     */
    public function addToCart(Request $request, string $slug): RedirectResponse
    {
        $product = Product::where('slug', $slug)->firstOrFail();

        if (! $product->isPurchasable()) {
            return back()->with('error', $product->name.' is currently available on request only.');
        }

        $cart = $this->cartFromSession();

        $quantity = (int) ($cart[$slug]['quantity'] ?? 0) + 1;

        if ($quantity > CheckoutService::MAX_QUANTITY_PER_LINE) {
            return back()->with('error', sprintf(
                'You can order at most %d of %s.',
                CheckoutService::MAX_QUANTITY_PER_LINE,
                $product->name
            ));
        }

        // The session stores the slug and the quantity only. Name, price and
        // image are re-read from the database at render and at checkout so a
        // client cannot dictate them and a price change is picked up.
        $cart[$slug] = ['quantity' => $quantity];

        $request->session()->put('cart', $cart);

        return back()->with('success', 'Added '.$product->name.' to cart.');
    }

    public function cart()
    {
        $cart = $this->cartFromSession();
        $items = $this->hydrateCart($cart);

        return Inertia::render('Products/Cart', [
            'items' => $items->map(fn (array $line) => [
                'product' => $this->productSummary($line['product']),
                'quantity' => $line['quantity'],
                'line_total' => $line['line_total'],
            ])->values()->all(),
            'total' => $this->cartTotal($items),
            'currency' => PesepayClient::currency(),
        ]);
    }

    public function updateCart(Request $request, string $slug): RedirectResponse
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        $validated = $request->validate([
            'quantity' => ['required', 'integer'],
        ]);

        $cart = $this->cartFromSession();
        $quantity = (int) $validated['quantity'];

        if ($quantity <= 0) {
            unset($cart[$slug]);
            $request->session()->put('cart', $cart);

            return redirect()->route('products.cart')->with('success', 'Removed '.$product->name.' from cart.');
        }

        if (! $product->isPurchasable()) {
            return redirect()->route('products.cart')->with('error', $product->name.' is currently available on request only.');
        }

        if ($quantity > CheckoutService::MAX_QUANTITY_PER_LINE) {
            return redirect()->route('products.cart')->with('error', sprintf(
                'You can order at most %d of %s.',
                CheckoutService::MAX_QUANTITY_PER_LINE,
                $product->name
            ));
        }

        $cart[$slug] = ['quantity' => $quantity];
        $request->session()->put('cart', $cart);

        return redirect()->route('products.cart')->with('success', 'Updated quantity for '.$product->name.'.');
    }

    public function removeFromCart(Request $request, string $slug): RedirectResponse
    {
        $cart = $this->cartFromSession();
        unset($cart[$slug]);

        $request->session()->put('cart', $cart);

        return redirect()->route('products.cart')->with('success', 'Removed from cart.');
    }

    public function clearCart(Request $request): RedirectResponse
    {
        $request->session()->forget('cart');

        return redirect()->route('products.cart')->with('success', 'Cart cleared.');
    }

    /**
     * Put the basket snapshotted at checkout back into the session cart.
     *
     * Reached from the pending/failed page after an abandoned or rejected
     * payment, so the customer is never left with an empty cart through no
     * fault of their own. POST only, like the other cart mutations, so it
     * sits behind CSRF protection. Quantities are re-bounded here because
     * the session payload is client-visible state.
     */
    public function restoreCart(Request $request): RedirectResponse
    {
        $snapshot = $request->session()->get('checkout_cart_snapshot');

        if (! is_array($snapshot) || $snapshot === []) {
            return redirect()->route('products.cart')
                ->with('error', 'There is no saved basket to restore. Your cart is unchanged.');
        }

        $cart = $this->cartFromSession();

        foreach ($snapshot as $slug => $line) {
            if (! is_string($slug) || $slug === '' || ! is_array($line)) {
                continue;
            }

            $quantity = (int) ($line['quantity'] ?? 0);

            if ($quantity < 1) {
                continue;
            }

            $cart[$slug] = ['quantity' => min($quantity, CheckoutService::MAX_QUANTITY_PER_LINE)];
        }

        $request->session()->put('cart', $cart);

        return redirect()->route('products.cart')
            ->with('success', 'Your basket has been restored. Review it and check out again when you are ready.');
    }

    /**
     * Create the order and hand off to the gateway.
     *
     * POST only: this mutates state, spends a gateway reference number, and
     * snapshots the cart. As a GET it fired on link prefetch, and a double
     * visit produced two live payments against one basket.
     */
    public function checkout(CheckoutRequest $request): RedirectResponse
    {
        $cart = $this->cartFromSession();

        if ($cart === []) {
            return redirect()->route('products.cart')->with('error', 'Your cart is empty.');
        }

        try {
            $order = $this->checkout->createOrderFromCart(
                $cart,
                $request->user()?->id,
                $request->string('customer_name')->toString() ?: 'Guest',
                $request->string('customer_email')->toString(),
            );
        } catch (RuntimeException $e) {
            return redirect()->route('products.cart')->with('error', $e->getMessage());
        }

        try {
            $redirectUrl = $this->checkout->initiateGatewayPayment($order);
        } catch (RuntimeException $e) {
            // Misconfiguration, not a user error: log loudly, tell them to retry.
            Log::error('Pesepay client could not be constructed.', [
                'order_ulid' => $order->ulid,
                'error' => $e->getMessage(),
            ]);

            $order->markFailed('Payment provider is not configured.');

            return redirect()->route('products.cart')
                ->with('error', 'Payments are temporarily unavailable. Please try again shortly.');
        }

        if ($redirectUrl === null) {
            return redirect()->route('products.cart')
                ->with('error', 'We could not reach the payment provider. Your card has not been charged.');
        }

        $request->session()->put('checkout_order_ulid', $order->ulid);

        /*
         * Snapshot the basket instead of clearing it. The customer has not
         * paid yet: a rejected or abandoned payment must leave the cart
         * intact so it can be retried or restored (cart.restore) instead of
         * being destroyed at the gateway handoff. The real cart is cleared
         * only in checkoutSuccess() once the order verifies as paid.
         */
        $request->session()->put('checkout_cart_snapshot', $cart);

        return redirect()->away($redirectUrl);
    }

    /**
     * Landing page after the customer returns from the gateway.
     *
     * The gateway does not tell us the outcome here, so the order is looked up
     * from the session and then verified against the gateway. Only a verified
     * settlement renders a success page; anything else is stated as such.
     */
    public function checkoutSuccess(Request $request): RedirectResponse|\Inertia\Response
    {
        /*
         * get(), not pull(). The pending page tells the customer to hit
         * "Check again", and a browser refresh of the return URL is the
         * normal way people re-check a slow mobile-money confirmation. Pulling
         * the reference destroyed it on the first load, so every one of those
         * refreshes fell through to "we could not find a recent order" and told
         * a paying customer their order had vanished.
         */
        $ulid = $request->session()->get('checkout_order_ulid');

        if (! is_string($ulid) || $ulid === '') {
            return redirect()->route('products.cart')
                ->with('error', 'We could not find a recent order for this session. You can look up any order on the order status page (/orders/status) with its reference number and checkout email.');
        }

        $order = Order::where('ulid', $ulid)->first();

        if (! $order) {
            $request->session()->forget('checkout_order_ulid');

            return redirect()->route('products.cart')
                ->with('error', 'We could not find a recent order for this session. You can look up any order on the order status page (/orders/status) with its reference number and checkout email.');
        }

        try {
            $paid = $this->checkout->settle($order);
        } catch (RuntimeException $e) {
            Log::error('Pesepay client could not be constructed on return.', [
                'order_ulid' => $order->ulid,
                'error' => $e->getMessage(),
            ]);

            $paid = false;
        }

        if ($paid) {
            $request->session()->forget('checkout_order_ulid');

            // Payment verified against the gateway: only now is the basket
            // actually consumed. Until this point the cart (and its snapshot)
            // stay intact so a rejected or abandoned payment can be retried.
            $request->session()->forget('cart');
            $request->session()->forget('checkout_cart_snapshot');
        }

        if (! $paid && $order->isPending()) {
            /*
             * The customer may simply have been redirected before the gateway
             * finished settling. Say so rather than claiming a payment
             * succeeded, and let the webhook confirm it.
             */
            return Inertia::render('Products/Pending', [
                'order' => $this->orderSummary($order),
                'referenceNumber' => $order->reference_number,
            ]);
        }

        if (! $paid) {
            // The gateway gave a terminal rejection. Do not render the success
            // page for it, and do not keep inviting the customer to re-check.
            $request->session()->forget('checkout_order_ulid');

            return Inertia::render('Products/Pending', [
                'order' => $this->orderSummary($order),
                'referenceNumber' => $order->reference_number,
                'failed' => true,
            ]);
        }

        return Inertia::render('Products/CheckoutSuccess', [
            'order' => $this->orderSummary($order),
            'total' => (float) $order->total,
        ]);
    }

    /**
     * Gateway callback. pesePay POSTs an encrypted result here; the payload is
     * confirmed with check-payment before an order is marked paid, so an
     * unauthenticated caller cannot settle an order by posting to this URL.
     */
    public function checkoutWebhook(Request $request): JsonResponse
    {
        $reference = $request->input('referenceNumber')
            ?? $request->header('x-pesepay-reference-number');

        if (! is_string($reference) || $reference === '') {
            // Fall back to settling anything still pending for this session is
            // not possible here - webhooks are server-to-server. Accept the
            // ping so the gateway stops retrying, but record nothing.
            Log::warning('Pesepay webhook received without a reference number.');

            return response()->json(['status' => 'ignored']);
        }

        $order = Order::where('reference_number', $reference)->first();

        if (! $order) {
            Log::warning('Pesepay webhook for an unknown reference number.', [
                'reference_number' => $reference,
            ]);

            return response()->json(['status' => 'unknown_reference']);
        }

        try {
            $this->checkout->settle($order);
        } catch (RuntimeException $e) {
            Log::error('Pesepay webhook could not be processed.', [
                'order_ulid' => $order->ulid,
                'error' => $e->getMessage(),
            ]);

            return response()->json(['status' => 'error'], 500);
        }

        return response()->json(['status' => $order->fresh()->isPaid() ? 'paid' : 'pending']);
    }

    /**
     * The storefront fields a product page needs, resolved through the model
     * accessors so prices and image URLs cannot drift from the database.
     */
    private function renderMarkdown(string $source): string
    {
        $source = str_replace(['\\n', "\r\n"], "\n", $source);
        if (trim($source) === '') {
            return '';
        }

        $environment = new Environment([
            'html_input' => 'escape',
            'allow_unsafe_links' => false,
            'max_nesting_level' => 25,
        ]);

        $environment->addExtension(new CommonMarkCoreExtension);
        $environment->addExtension(new GithubFlavoredMarkdownExtension);
        $environment->addExtension(new ExternalLinkExtension([
            'open_in_new_window' => true,
            'nofollow' => true,
            'noopener' => true,
        ]));

        return (new MarkdownConverter($environment))->convert($source)->getContent();
    }

    /**
     * The sort the customer asked for, normalized to a value applySort()
     * understands. Anything missing or unknown means 'latest', so the
     * storefront dropdown always has a real ordering behind it.
     */
    private function effectiveSort(string $sort): string
    {
        return in_array($sort, ['latest', 'price_asc', 'price_desc', 'name'], true) ? $sort : 'latest';
    }

    private function applySort($query, string $sort): void
    {
        match ($sort) {
            'price_asc' => $query->orderByRaw('CASE WHEN price IS NULL THEN 1 ELSE 0 END')->orderBy('price'),
            'price_desc' => $query->orderByRaw('CASE WHEN price IS NULL THEN 1 ELSE 0 END')->orderByDesc('price'),
            'name' => $query->orderBy('name'),
            default => $query->latest('id'),
        };
    }

    private function productSummary(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'category' => $product->category,
            'description' => $product->description,
            'price' => $product->price !== null ? (float) $product->price : null,
            'formatted_price' => $product->formatted_price,
            'purchasable' => $product->isPurchasable(),
            'image_url' => $product->image_url,
            'gallery_urls' => $product->gallery_urls,
            'specs' => $product->specs,
        ];
    }

    private function orderSummary(Order $order): array
    {
        return [
            'ulid' => $order->ulid,
            'reference_number' => $order->reference_number,
            'customer_email' => $order->customer_email,
            'currency' => $order->currency,
            'formatted_total' => $order->formatted_total,
            'total' => (float) $order->total,
            'items' => $order->items ?? [],
        ];
    }

    /**
     * @return array<string, array{quantity: int}>
     */
    private function cartFromSession(): array
    {
        $cart = request()->session()->get('cart', []);

        return is_array($cart) ? $cart : [];
    }

    /**
     * Attach the live product record to each cart line.
     *
     * Lines whose product has since been deleted are dropped rather than
     * rendered from a stale session snapshot.
     *
     * @param  array<string, array{quantity: int}>  $cart
     * @return Collection<int, array{product: Product, quantity: int, line_total: float}>
     */
    private function hydrateCart(array $cart): Collection
    {
        if ($cart === []) {
            return collect();
        }

        return Product::whereIn('slug', array_keys($cart))
            ->get()
            ->map(fn (Product $product) => [
                'product' => $product,
                'quantity' => max(1, (int) ($cart[$product->slug]['quantity'] ?? 1)),
                'line_total' => round((float) $product->price * max(1, (int) ($cart[$product->slug]['quantity'] ?? 1)), 2),
            ])
            ->filter(fn (array $line) => $line['product']->isPurchasable())
            ->values();
    }

    /**
     * @param  Collection<int, array{product: Product, quantity: int, line_total: float}>  $items
     */
    private function cartTotal(Collection $items): float
    {
        return round((float) $items->sum('line_total'), 2);
    }

    /**
     * One image per category for the store landing page tiles.
     *
     * @param  Collection<int, string>  $categories
     * @return array<string, string>
     */
    private function categoryPreviewImages(Collection $categories): array
    {
        if ($categories->isEmpty()) {
            return [];
        }

        $previews = [];

        foreach (Product::whereIn('category', $categories)->get() as $product) {
            $url = $product->image_url ?? ($product->gallery_urls[0] ?? null);

            if ($url !== null && ! isset($previews[$product->category])) {
                $previews[$product->category] = $url;
            }
        }

        return $previews;
    }
}
