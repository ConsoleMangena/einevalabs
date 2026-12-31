<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Product;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PageController extends Controller
{
    public function home()
    {
        $latestPosts = [];
        $featuredProducts = [];

        try {
            $latestPosts = Post::query()
                ->published()
                ->latest('published_at')
                ->limit(3)
                ->get()
                ->map(fn (Post $post) => [
                    'id' => $post->id,
                    'title' => $post->title,
                    'slug' => $post->slug,
                    'excerpt' => $post->excerpt ?? Str::limit(strip_tags((string) $post->content), 120),
                    'image_url' => $post->image_url,
                    'published_at' => $post->published_at?->toIso8601String(),
                    'published_at_human' => $post->published_at?->format(PostController::PUBLISHED_DATE_FORMAT),
                ])
                ->all();

            $featuredProducts = Product::query()
                ->orderByRaw('CASE WHEN price IS NULL THEN 1 ELSE 0 END')
                ->latest('id')
                ->limit(4)
                ->get()
                ->map(fn (Product $product) => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'slug' => $product->slug,
                    'category' => $product->category,
                    'formatted_price' => $product->formatted_price,
                    'purchasable' => $product->isPurchasable(),
                    'image_url' => $product->image_url,
                ])
                ->all();
        } catch (\Throwable $e) {
            report($e);
        }

        return Inertia::render('Home', [
            'latestPosts' => $latestPosts,
            'featuredProducts' => $featuredProducts,
        ]);
    }

    public function about()
    {
        return Inertia::render('About');
    }

    public function services()
    {
        return Inertia::render('Services');
    }

    public function projects()
    {
        return Inertia::render('Projects');
    }

    public function team()
    {
        return Inertia::render('Team');
    }

    public function contact()
    {
        return Inertia::render('Contact');
    }

    /**
     * XML sitemap for the public pages plus blog posts and store products.
     * Post/product URLs are wrapped defensively so the sitemap still renders
     * (with the static pages) if the database is unreachable.
     *
     * <changefreq> and <priority> are emitted nowhere: Google ignores both.
     * <lastmod> appears only where a real date exists (posts and products,
     * from their own timestamps); static pages and category URLs render
     * <loc> only rather than a fabricated date.
     */
    public function sitemap()
    {
        $pages = [
            ['loc' => route('home')],
            ['loc' => route('about')],
            ['loc' => route('services')],
            ['loc' => route('projects')],
            ['loc' => route('projects.sitesurveyor')],
            ['loc' => route('team')],
            ['loc' => route('contact')],
            ['loc' => route('posts.index')],
            ['loc' => route('products.index')],
            ['loc' => route('privacy')],
            ['loc' => route('ethics')],
        ];

        try {
            foreach (Post::query()->published()->latest('published_at')->get() as $post) {
                $pages[] = [
                    'loc' => route('posts.show', $post),
                    'lastmod' => optional($post->updated_at ?? $post->published_at)->toDateString(),
                ];
            }
            $categories = Product::query()->select('category')->distinct()->orderBy('category')->pluck('category');
            foreach ($categories as $category) {
                $pages[] = ['loc' => route('products.category', ['category' => $category])];
            }
            foreach (Product::query()->latest()->get() as $product) {
                $pages[] = [
                    'loc' => route('products.show', $product),
                    'lastmod' => optional($product->updated_at)->toDateString(),
                ];
            }
        } catch (\Throwable $e) {
            report($e);
        }

        $xml = view('sitemap', ['pages' => $pages])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=utf-8']);
    }

    public function privacy()
    {
        return Inertia::render('Privacy');
    }

    public function ethics()
    {
        return Inertia::render('Ethics');
    }

    public function sitesurveyor()
    {
        return Inertia::render('SiteSurveyor');
    }

}
