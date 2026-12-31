<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SchemaTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Extract and decode every JSON-LD block from a rendered page.
     *
     * @return list<array<string, mixed>>
     */
    private function schemasFrom(string $content): array
    {
        preg_match_all('/<script type="application\/ld\+json">(.*?)<\/script>/s', $content, $matches);

        $schemas = [];

        foreach ($matches[1] as $json) {
            $decoded = json_decode($json, true);

            $this->assertSame(
                JSON_ERROR_NONE,
                json_last_error(),
                'Invalid JSON in ld+json block: '.$json
            );

            $this->assertIsArray($decoded);
            $schemas[] = $decoded;
        }

        return $schemas;
    }

    /**
     * @param  list<array<string, mixed>>  $schemas
     * @return list<string|null>
     */
    private function typesOf(array $schemas): array
    {
        return array_map(fn (array $schema) => $schema['@type'] ?? null, $schemas);
    }

    /**
     * @param  list<array<string, mixed>>  $schemas
     * @return list<array<string, mixed>>
     */
    private function ofType(array $schemas, string $type): array
    {
        return array_values(array_filter(
            $schemas,
            fn (array $schema) => ($schema['@type'] ?? null) === $type
        ));
    }

    public function test_home_page_outputs_organization_and_website_schemas(): void
    {
        $response = $this->get('/');

        $response->assertOk();

        $schemas = $this->schemasFrom($response->getContent());
        $types = $this->typesOf($schemas);

        $this->assertContains('Organization', $types);
        $this->assertContains('WebSite', $types);

        $organization = $this->ofType($schemas, 'Organization')[0];
        $this->assertSame('EINEVA Labs', $organization['name']);
        $this->assertSame('https://eineva.co.zw', $organization['url']);

        $website = $this->ofType($schemas, 'WebSite')[0];
        $this->assertSame('en-ZW', $website['inLanguage']);
    }

    public function test_every_json_ld_block_on_core_pages_is_valid_json(): void
    {
        Post::factory()->create(['published_at' => now()->subDay()]);
        Product::factory()->create();

        foreach (['/', '/about', '/services', '/projects', '/team', '/contact', '/blog', '/store'] as $url) {
            $response = $this->get($url);

            $response->assertOk();

            $schemas = $this->schemasFrom($response->getContent());

            $this->assertNotEmpty($schemas, "No JSON-LD schemas found on {$url}");
            $this->assertContains('Organization', $this->typesOf($schemas));
            $this->assertContains('WebSite', $this->typesOf($schemas));
        }
    }

    public function test_blog_post_page_outputs_blog_posting_and_breadcrumbs(): void
    {
        $post = Post::factory()->create([
            'title' => 'Structured Data Field Note',
            'published_at' => now()->subDay(),
        ]);

        $response = $this->get(route('posts.show', $post));

        $response->assertOk();

        $schemas = $this->schemasFrom($response->getContent());

        $blogPostings = $this->ofType($schemas, 'BlogPosting');
        $this->assertNotEmpty($blogPostings);
        $this->assertSame('Structured Data Field Note', $blogPostings[0]['headline']);
        $this->assertSame('Organization', $blogPostings[0]['author']['@type'] ?? null);
        $this->assertSame(
            route('posts.show', $post),
            $blogPostings[0]['mainEntityOfPage']['@id'] ?? null
        );

        $breadcrumbs = $this->ofType($schemas, 'BreadcrumbList');
        $this->assertNotEmpty($breadcrumbs);
        $this->assertSame(
            ['Home', 'Blog', 'Structured Data Field Note'],
            array_column($breadcrumbs[0]['itemListElement'], 'name')
        );
    }

    public function test_product_page_outputs_product_offer_and_breadcrumbs(): void
    {
        $product = Product::factory()->create([
            'name' => 'Structured Data Tracker',
            'price' => 199.99,
        ]);

        $response = $this->get(route('products.show', $product));

        $response->assertOk();

        $schemas = $this->schemasFrom($response->getContent());

        $products = $this->ofType($schemas, 'Product');
        $this->assertNotEmpty($products);
        $this->assertSame('Structured Data Tracker', $products[0]['name']);

        $offer = $products[0]['offers'] ?? null;
        $this->assertIsArray($offer);
        $this->assertSame('Offer', $offer['@type'] ?? null);
        $this->assertSame(199.99, $offer['price'] ?? null);
        $this->assertSame('USD', $offer['priceCurrency'] ?? null);

        $breadcrumbs = $this->ofType($schemas, 'BreadcrumbList');
        $this->assertNotEmpty($breadcrumbs);
        $this->assertSame(
            ['Home', 'Store', 'Structured Data Tracker'],
            array_column($breadcrumbs[0]['itemListElement'], 'name')
        );
    }

    public function test_product_without_price_outputs_no_offer(): void
    {
        $product = Product::factory()->onRequest()->create();

        $response = $this->get(route('products.show', $product));

        $response->assertOk();

        $products = $this->ofType($this->schemasFrom($response->getContent()), 'Product');

        $this->assertNotEmpty($products);
        $this->assertArrayNotHasKey('offers', $products[0]);
    }

    public function test_user_content_cannot_break_out_of_the_script_tag(): void
    {
        $post = Post::factory()->create([
            'title' => 'Evil </script><script>alert(1)</script> Title',
            'published_at' => now()->subDay(),
        ]);

        $response = $this->get(route('posts.show', $post));

        $response->assertOk();

        // If the title were emitted unescaped, the regex would terminate the
        // block early and json_decode would fail inside schemasFrom().
        $blogPostings = $this->ofType($this->schemasFrom($response->getContent()), 'BlogPosting');

        $this->assertNotEmpty($blogPostings);
        $this->assertSame('Evil </script><script>alert(1)</script> Title', $blogPostings[0]['headline']);
    }
}
