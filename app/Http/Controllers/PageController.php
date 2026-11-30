<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class PageController extends Controller
{
    public function home()
    {
        return Inertia::render('Home');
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
     */
    public function sitemap()
    {
        $pages = [
            ['loc' => route('home'), 'changefreq' => 'weekly', 'priority' => '1.0'],
            ['loc' => route('about'), 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => route('services'), 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => route('projects'), 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => route('projects.sitesurveyor'), 'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => route('team'), 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => route('contact'), 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => route('posts.index'), 'changefreq' => 'daily', 'priority' => '0.8'],
            ['loc' => route('products.index'), 'changefreq' => 'daily', 'priority' => '0.8'],
            ['loc' => route('privacy'), 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => route('ethics'), 'changefreq' => 'yearly', 'priority' => '0.3'],
        ];

        try {
            foreach (\App\Models\Post::query()->whereNotNull('published_at')->latest()->get() as $post) {
                $pages[] = ['loc' => route('posts.show', $post), 'lastmod' => optional($post->updated_at)->toDateString(), 'changefreq' => 'monthly', 'priority' => '0.7'];
            }
            foreach (\App\Models\Product::query()->latest()->get() as $product) {
                $pages[] = ['loc' => route('products.show', $product), 'lastmod' => optional($product->updated_at)->toDateString(), 'changefreq' => 'weekly', 'priority' => '0.6'];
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
