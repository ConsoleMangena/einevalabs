<?php

namespace App\Support;

use Illuminate\Support\Str;

/**
 * Server-rendered JSON-LD structured data for the SPA shell.
 *
 * The site is client-side rendered, so the HTML Googlebot first downloads
 * contains almost no content. inertia-laravel passes the page array to the
 * root Blade view (Response.php: ResponseFactory::view($this->rootView,
 * $this->viewData + ['page' => $page])), which lets us emit schema.org
 * markup into the raw HTML from $page['component'] and $page['props'].
 *
 * Only fields whose data actually exists in the props are emitted - nothing
 * is fabricated.
 */
class Schema
{
    private const SITE_NAME = 'EINEVA Labs';

    private const SITE_URL = 'https://eineva.co.zw';

    /**
     * Social profiles linked from the site footer (resources/js/Layouts/App.jsx).
     *
     * @var list<string>
     */
    private const SAME_AS = [
        'https://www.linkedin.com/in/consolemangena404/',
        'https://www.facebook.com/einevalabs/',
        'https://github.com/einevalabs',
    ];

    /**
     * Build the list of schema.org arrays for an Inertia page.
     *
     * @param  array{component?: string, props?: array<string, mixed>}  $page
     * @return list<array<string, mixed>>
     */
    public static function resolve(array $page): array
    {
        $component = (string) ($page['component'] ?? '');
        $props = is_array($page['props'] ?? null) ? $page['props'] : [];

        $schemas = [
            self::organization(),
            self::website(),
        ];

        if ($component === 'Posts/Show' && is_array($props['post'] ?? null)) {
            $post = $props['post'];
            $schemas[] = self::blogPosting($post);
            $schemas[] = self::breadcrumbs([
                ['Home', route('home')],
                ['Blog', route('posts.index')],
                [(string) ($post['title'] ?? 'Post'), route('posts.show', (string) ($post['slug'] ?? ''))],
            ]);
        }

        if ($component === 'Products/Show' && is_array($props['product'] ?? null)) {
            $product = $props['product'];
            $schemas[] = self::product($product);
            $schemas[] = self::breadcrumbs([
                ['Home', route('home')],
                ['Store', route('products.index')],
                [(string) ($product['name'] ?? 'Product'), route('products.show', (string) ($product['slug'] ?? ''))],
            ]);
        }

        if ($component === 'Products/Category' && filled($props['category'] ?? null)) {
            $category = (string) $props['category'];
            $schemas[] = self::breadcrumbs([
                ['Home', route('home')],
                ['Store', route('products.index')],
                [$category, route('products.category', ['category' => $category])],
            ]);
        }

        return array_values(array_filter($schemas));
    }

    /**
     * @return array<string, mixed>
     */
    private static function organization(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => self::SITE_NAME,
            'url' => self::SITE_URL,
            'logo' => self::SITE_URL.'/assets/logo/favicon-512.png',
            'sameAs' => self::SAME_AS,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private static function website(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            'name' => self::SITE_NAME,
            'url' => self::SITE_URL,
            'inLanguage' => 'en-ZW',
        ];
    }

    /**
     * @param  array<string, mixed>  $post  The 'post' prop from PostController::show.
     * @return array<string, mixed>
     */
    private static function blogPosting(array $post): array
    {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'BlogPosting',
            'headline' => (string) ($post['title'] ?? ''),
            'mainEntityOfPage' => [
                '@type' => 'WebPage',
                '@id' => route('posts.show', (string) ($post['slug'] ?? '')),
            ],
            'author' => [
                '@type' => 'Organization',
                'name' => self::SITE_NAME,
                'url' => self::SITE_URL,
            ],
        ];

        if (filled($post['excerpt'] ?? null)) {
            $schema['description'] = strip_tags((string) $post['excerpt']);
        }

        if ($image = self::absoluteUrl($post['image_url'] ?? null)) {
            $schema['image'] = $image;
        }

        // published_at arrives as an ISO8601 string; the props carry no
        // updated_at, so dateModified is only emitted when present.
        if (filled($post['published_at'] ?? null)) {
            $schema['datePublished'] = (string) $post['published_at'];
        }

        if (filled($post['updated_at'] ?? null)) {
            $schema['dateModified'] = (string) $post['updated_at'];
        }

        return $schema;
    }

    /**
     * @param  array<string, mixed>  $product  The 'product' prop from ProductController::show.
     * @return array<string, mixed>
     */
    private static function product(array $product): array
    {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'Product',
            'name' => (string) ($product['name'] ?? ''),
            'url' => route('products.show', (string) ($product['slug'] ?? '')),
            'sku' => (string) ($product['slug'] ?? $product['id'] ?? ''),
        ];

        if (filled($product['category'] ?? null)) {
            $schema['category'] = (string) $product['category'];
        }

        // description_html is rendered markdown; the raw prop is markdown
        // source. Either way, strip tags so only text reaches the schema.
        $description = (string) ($product['description_html'] ?? $product['description'] ?? '');
        if (trim(strip_tags($description)) !== '') {
            $schema['description'] = trim(strip_tags($description));
        }

        if ($image = self::absoluteUrl($product['image_url'] ?? null)) {
            $schema['image'] = $image;
        }

        // A null price means "price on request" in this codebase, not free,
        // so no Offer is emitted for it. The props carry no currency of their
        // own; the storefront charges in the configured gateway currency.
        if (isset($product['price']) && is_numeric($product['price'])) {
            $schema['offers'] = [
                '@type' => 'Offer',
                'url' => route('products.show', (string) ($product['slug'] ?? '')),
                'price' => (float) $product['price'],
                'priceCurrency' => config('services.pesepay.currency', 'USD'),
                'availability' => 'https://schema.org/InStock',
            ];
        }

        return $schema;
    }

    /**
     * @param  list<array{0: string, 1: string}>  $items  [name, url] pairs, in order.
     * @return array<string, mixed>
     */
    private static function breadcrumbs(array $items): array
    {
        $position = 0;

        return [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => array_map(function (array $item) use (&$position): array {
                $position++;

                return [
                    '@type' => 'ListItem',
                    'position' => $position,
                    'name' => $item[0],
                    'item' => $item[1],
                ];
            }, $items),
        ];
    }

    /**
     * Resolve a prop image path to an absolute URL. Paths stored relative to
     * the public disk arrive as "/storage/..." and need the app root prepended;
     * already-absolute URLs pass through untouched.
     */
    private static function absoluteUrl(mixed $path): ?string
    {
        if (! is_string($path) || trim($path) === '') {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://', '//'])) {
            return $path;
        }

        return url($path);
    }
}
