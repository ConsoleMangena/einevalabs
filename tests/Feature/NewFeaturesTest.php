<?php

namespace Tests\Feature;

use App\Mail\OrderReceiptMail;
use App\Models\Order;
use App\Models\Post;
use App\Models\Product;
use App\Models\Subscriber;
use App\Services\CheckoutService;
use App\Services\Pesepay\Response as PesepayResponse;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class NewFeaturesTest extends TestCase
{
    use RefreshDatabase;

    public function test_security_headers_are_attached_to_web_responses(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('Permissions-Policy');
    }

    public function test_blog_rss_feed_includes_published_posts_only(): void
    {
        $published = Post::factory()->create([
            'title' => 'Published Field Note',
            'published_at' => now()->subDay(),
        ]);

        Post::factory()->create([
            'title' => 'Draft Field Note',
            'published_at' => null,
        ]);

        Post::factory()->create([
            'title' => 'Future Field Note',
            'published_at' => now()->addDays(2),
        ]);

        $response = $this->get(route('posts.feed'));

        $response->assertOk()
            ->assertHeader('Content-Type', 'application/rss+xml; charset=utf-8')
            ->assertSee($published->title)
            ->assertDontSee('Draft Field Note')
            ->assertDontSee('Future Field Note');
    }

    public function test_cart_update_and_clear_work_with_bounds(): void
    {
        $product = Product::factory()->create([
            'price' => 45.00,
        ]);

        $this->post(route('products.addToCart', $product->slug))->assertRedirect();
        $this->assertSame(1, session('cart')[$product->slug]['quantity']);

        $this->post(route('products.updateCart', $product->slug), ['quantity' => 3])
            ->assertRedirect(route('products.cart'));
        $this->assertSame(3, session('cart')[$product->slug]['quantity']);

        $this->post(route('products.updateCart', $product->slug), ['quantity' => 0])
            ->assertRedirect(route('products.cart'));
        $this->assertArrayNotHasKey($product->slug, session('cart', []));

        $this->post(route('products.addToCart', $product->slug));
        $this->post(route('products.clearCart'))
            ->assertRedirect(route('products.cart'));
        $this->assertEmpty(session('cart', []));
    }

    public function test_order_status_lookup_requires_matching_email(): void
    {
        $order = Order::create([
            'customer_name' => 'Test Buyer',
            'customer_email' => 'buyer@example.com',
            'currency' => 'USD',
            'total' => 120.00,
            'status' => Order::STATUS_PAID,
            'reference_number' => 'REF-12345',
            'items' => [['name' => 'GPS Tracker', 'quantity' => 1, 'line_total' => 120.00]],
            'paid_at' => now(),
        ]);

        $this->get(route('orders.status'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Products/OrderStatus'));

        $this->post(route('orders.status.lookup'), [
            'reference' => 'REF-12345',
            'email' => 'wrong@example.com',
        ])->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/OrderStatus')
                ->where('notFound', true)
                ->where('order', null));

        $this->post(route('orders.status.lookup'), [
            'reference' => 'REF-12345',
            'email' => 'BUYER@example.com',
        ])->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/OrderStatus')
                ->where('notFound', false)
                ->where('order.ulid', $order->ulid)
                ->where('order.status', Order::STATUS_PAID));
    }

    public function test_order_receipt_email_is_sent_once_when_settled(): void
    {
        Mail::fake();

        $order = Order::create([
            'customer_name' => 'Test Buyer',
            'customer_email' => 'receipt@example.com',
            'currency' => 'USD',
            'total' => 99.00,
            'status' => Order::STATUS_PENDING,
            'reference_number' => 'REF-MAIL-1',
            'items' => [['name' => 'Sensor Kit', 'quantity' => 1, 'line_total' => 99.00]],
        ]);

        $response = new PesepayResponse(
            referenceNumber: 'REF-MAIL-1',
            paid: true,
            data: ['transactionStatus' => 'SUCCESS'],
        );

        $service = app(CheckoutService::class);

        $this->assertTrue($service->applyGatewayResponse($order, $response));
        $this->assertTrue($service->applyGatewayResponse($order->fresh(), $response));

        Mail::assertSent(OrderReceiptMail::class, 1);
        Mail::assertSent(OrderReceiptMail::class, fn (OrderReceiptMail $mail) => $mail->hasTo('receipt@example.com'));
    }

    public function test_signed_newsletter_unsubscribe_removes_subscriber(): void
    {
        $subscriber = Subscriber::create(['email' => 'reader@example.com']);

        $this->get(route('newsletter.unsubscribe', $subscriber))
            ->assertForbidden();

        $signedUrl = URL::signedRoute('newsletter.unsubscribe', $subscriber);

        $this->get($signedUrl)
            ->assertRedirect(route('home'));

        $this->assertDatabaseMissing('subscribers', ['id' => $subscriber->id]);
    }

    public function test_google_site_verification_file_is_published(): void
    {
        $path = public_path('google53813d9bd0a30112.html');

        $this->assertFileExists($path);
        $this->assertSame(
            'google-site-verification: google53813d9bd0a30112.html',
            trim(file_get_contents($path))
        );
    }

    public function test_favicon_ico_is_published_with_multiple_sizes(): void
    {
        $path = public_path('favicon.ico');

        $this->assertFileExists($path);

        $data = file_get_contents($path);
        $header = unpack('vreserved/vtype/vcount', substr($data, 0, 6));

        $this->assertSame(0, $header['reserved']);
        $this->assertSame(1, $header['type']);
        $this->assertGreaterThanOrEqual(3, $header['count']);

        $sizes = [];

        for ($i = 0; $i < $header['count']; $i++) {
            $entry = unpack('Cwidth/Cheight/Ccolors/Creserved/vplanes/vbits/Vlength/Voffset', substr($data, 6 + $i * 16, 16));
            $size = $entry['width'] === 0 ? 256 : $entry['width'];
            $sizes[] = $size;

            $info = getimagesizefromstring(substr($data, $entry['offset'], $entry['length']));
            $this->assertNotFalse($info, "ICO entry {$i} is not a valid image");
            $this->assertSame($size, $info[0]);
            $this->assertSame($size, $info[1]);
        }

        $this->assertContains(32, $sizes);
        $this->assertContains(256, $sizes);
    }

    public function test_homepage_declares_high_resolution_favicon_links(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('favicon.ico', false)
            ->assertSee('sizes="192x192"', false)
            ->assertSee('assets/logo/favicon-192.png', false);
    }
}
