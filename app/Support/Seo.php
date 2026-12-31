<?php

namespace App\Support;

use Illuminate\Support\Str;

/*
| Resolves the server-rendered SEO head tags (<title>, meta description,
| canonical) for an Inertia page array.
|
| The site is a client-side-rendered SPA, so the raw HTML of every page used
| to carry the same static title and description from app.blade.php. The root
| Blade view receives the Inertia page array ($page['component'], $page['props']),
| which is enough to render unique tags on the first pass - no SSR needed.
|
| Static pages come from config/seo.php; dynamic pages (blog posts, store
| products, store categories) are built from their page props; anything else
| (cart, checkout, order status, error pages) falls back to the default tags.
 */
class Seo
{
    /**
     * @param  array{component?: string, props?: array<string, mixed>}  $page
     * @return array{title: string, description: string, canonical: string}
     */
    public static function resolve(array $page): array
    {
        $component = (string) ($page['component'] ?? '');
        $props = isset($page['props']) && is_array($page['props']) ? $page['props'] : [];

        [$title, $description] = match ($component) {
            'Posts/Show' => self::postTags(isset($props['post']) && is_array($props['post']) ? $props['post'] : []),
            'Products/Show' => self::productTags(isset($props['product']) && is_array($props['product']) ? $props['product'] : []),
            'Products/Category' => self::categoryTags($props['category'] ?? null),
            default => self::staticTags($component),
        };

        return [
            'title' => $title,
            'description' => $description,
            // current() is the request URL without the query string, so
            // filter/sort parameters never fragment the canonical tag.
            'canonical' => url()->current(),
        ];
    }

    /**
     * Tags for a component listed in config/seo.php, or the default tags.
     *
     * @return array{0: string, 1: string}
     */
    private static function staticTags(string $component): array
    {
        $pages = config('seo.pages', []);
        $entry = is_array($pages) && isset($pages[$component]) && is_array($pages[$component])
            ? $pages[$component]
            : config('seo.default', []);

        return self::tagPair($entry);
    }

    /**
     * @param  array<string, mixed>  $post  The 'post' prop from PostController::show.
     * @return array{0: string, 1: string}
     */
    private static function postTags(array $post): array
    {
        $title = trim((string) ($post['title'] ?? ''));

        if ($title === '') {
            return self::staticTags('Posts/Show');
        }

        $description = trim((string) ($post['excerpt'] ?? ''));

        if ($description === '') {
            $description = Str::limit(self::plainText((string) ($post['content_html'] ?? '')), 155);
        }

        return self::tagPair([
            'title' => $title.' | EINEVA Labs',
            'description' => $description,
        ]);
    }

    /**
     * @param  array<string, mixed>  $product  The 'product' prop from ProductController::show.
     * @return array{0: string, 1: string}
     */
    private static function productTags(array $product): array
    {
        $name = trim((string) ($product['name'] ?? ''));

        if ($name === '') {
            return self::staticTags('Products/Show');
        }

        // Prefer the rendered HTML (markdown already converted), falling back
        // to the raw markdown source when the prop is absent.
        $html = $product['description_html'] ?? null;
        $source = is_string($html) && trim($html) !== ''
            ? $html
            : (string) ($product['description'] ?? '');

        return self::tagPair([
            'title' => $name.' | EINEVA Marketplace',
            'description' => Str::limit(self::plainText($source), 155),
        ]);
    }

    /**
     * @return array{0: string, 1: string}
     */
    private static function categoryTags(mixed $category): array
    {
        $category = trim((string) $category);

        if ($category === '') {
            return self::staticTags('Products/Category');
        }

        return self::tagPair([
            'title' => $category.' | EINEVA Marketplace',
            'description' => "Browse {$category} at EINEVA Marketplace, the EINEVA Labs equipment store.",
        ]);
    }

    /**
     * Normalise a config/prop pair into [title, description], falling back to
     * the default tags for any missing piece so the head never renders empty.
     *
     * @param  array<string, mixed>  $entry
     * @return array{0: string, 1: string}
     */
    private static function tagPair(array $entry): array
    {
        $default = config('seo.default', []);
        $default = is_array($default) ? $default : [];

        $title = trim((string) ($entry['title'] ?? ''));
        $description = trim((string) ($entry['description'] ?? ''));

        return [
            $title !== '' ? $title : (string) ($default['title'] ?? 'EINEVA Labs | Technology & Geospatial Company'),
            $description !== '' ? $description : (string) ($default['description'] ?? ''),
        ];
    }

    /**
     * Strip tags and collapse whitespace so a markdown/HTML source becomes a
     * single-line meta description.
     */
    private static function plainText(string $html): string
    {
        return trim((string) preg_replace('/\s+/', ' ', strip_tags($html)));
    }
}
