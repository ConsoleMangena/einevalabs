<?php

namespace App\Support;

use Illuminate\Support\Str;

/*
| Resolves the server-rendered SEO head tags (<title>, meta description,
| canonical, Open Graph and Twitter cards) for an Inertia page array.
|
| The site is a client-side-rendered SPA, so the raw HTML of every page used
| to carry the same static title and description from app.blade.php. The root
| Blade view receives the Inertia page array ($page['component'], $page['props']),
| which is enough to render unique tags on the first pass - no SSR needed.
|
| Static pages come from config/seo.php; dynamic pages (blog posts, store
| products, store categories) are built from their page props; anything else
| (cart, checkout, order status, error pages) falls back to the default tags.
|
| The 'og' and 'twitter' arrays are looped out by app.blade.php; underscores
| in an og key map to colons in the meta property (image_alt → og:image:alt).
 */
class Seo
{
    /**
     * @param  array{component?: string, props?: array<string, mixed>}  $page
     * @return array{title: string, description: string, canonical: string, og: array<string, string>, twitter: array<string, string>}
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

        // current() is the request URL without the query string, so
        // filter/sort parameters never fragment the canonical tag.
        $canonical = url()->current();

        /*
         * Social cards. Every page shares its resolved title/description; a
         * blog post additionally switches og:type to 'article' and shares its
         * own cover image instead of the generic site card.
         */
        $post = $component === 'Posts/Show' && isset($props['post']) && is_array($props['post'])
            ? $props['post']
            : null;

        $isArticle = $post !== null && trim((string) ($post['title'] ?? '')) !== '';

        $postImage = $isArticle ? self::absoluteUrl($post['image_url'] ?? null) : null;
        $image = $postImage ?? self::defaultImage();

        $og = [
            'type' => $isArticle ? 'article' : 'website',
            'url' => $canonical,
            'title' => $title,
            'description' => $description,
            'image' => $image,
            'image_alt' => $isArticle ? trim((string) $post['title']) : self::defaultImageAlt(),
        ];

        // The generic share card is a known 1200x630 PNG, so its hint tags
        // are emitted. A post cover has unknown dimensions and mime type,
        // and wrong hints would break the preview, so they are omitted there.
        if ($postImage === null) {
            $og['image_type'] = 'image/png';
            $og['image_width'] = '1200';
            $og['image_height'] = '630';
        }

        $twitter = [
            'card' => 'summary_large_image',
            'title' => $title,
            'description' => $description,
            'image' => $image,
        ];

        return [
            'title' => $title,
            'description' => $description,
            'canonical' => $canonical,
            'og' => $og,
            'twitter' => $twitter,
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

    /**
     * The generic social share card, used on every page without its own image.
     */
    private static function defaultImage(): string
    {
        return asset('assets/images/og-share.png');
    }

    private static function defaultImageAlt(): string
    {
        return 'EINEVA Labs: Secure Systems. Spatial Intelligence.';
    }

    /**
     * Resolve a prop image path to an absolute URL, mirroring
     * Schema::absoluteUrl(). Paths stored relative to the public disk arrive
     * as "/storage/..." and need the app root prepended; already-absolute
     * URLs pass through untouched. Anything unusable by a social crawler
     * (empty, data: URI) returns null so the caller falls back to the
     * default card.
     */
    private static function absoluteUrl(mixed $path): ?string
    {
        if (! is_string($path) || trim($path) === '') {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://', '//'])) {
            return $path;
        }

        if (Str::startsWith($path, 'data:')) {
            return null;
        }

        return url($path);
    }
}
