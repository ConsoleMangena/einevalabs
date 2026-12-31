<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SitemapTest extends TestCase
{
    use RefreshDatabase;

    public function test_sitemap_returns_200_with_an_xml_content_type(): void
    {
        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/xml; charset=utf-8');
    }

    public function test_sitemap_lists_a_published_post_with_a_real_lastmod(): void
    {
        $post = Post::factory()->create();

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $this->assertMatchesRegularExpression(
            '~<loc>'.preg_quote(route('posts.show', $post), '~').'</loc>\s*<lastmod>\d{4}-\d{2}-\d{2}</lastmod>~',
            $response->getContent()
        );
    }

    public function test_sitemap_lists_a_product_with_lastmod_but_its_category_url_without(): void
    {
        $product = Product::factory()->create(['category' => 'High Performance PC']);

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $content = $response->getContent();

        // The product URL carries a lastmod from its real updated_at timestamp.
        $this->assertMatchesRegularExpression(
            '~<loc>'.preg_quote(route('products.show', $product), '~').'</loc>\s*<lastmod>\d{4}-\d{2}-\d{2}</lastmod>~',
            $content
        );

        // A category URL is derived from products, not a dated resource, so it
        // renders <loc> only - no fabricated lastmod.
        $this->assertMatchesRegularExpression(
            '~<loc>'.preg_quote(route('products.category', ['category' => 'High Performance PC']), '~').'</loc>\s*</url>~',
            $content
        );
    }

    public function test_sitemap_contains_the_url_encoded_category_url(): void
    {
        Product::factory()->create(['category' => 'High Performance PC']);

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $response->assertSee(route('products.category', ['category' => 'High Performance PC']), false);
        $this->assertStringContainsString('/store/category/High%20Performance%20PC', $response->getContent());
    }

    public function test_sitemap_omits_changefreq_and_priority(): void
    {
        Post::factory()->create();
        Product::factory()->create();

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $this->assertStringNotContainsString('changefreq', $response->getContent());
        $this->assertStringNotContainsString('priority', $response->getContent());
    }

    public function test_static_pages_render_loc_only_when_no_dated_records_exist(): void
    {
        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $this->assertStringContainsString('<loc>'.route('home').'</loc>', $response->getContent());
        $this->assertStringNotContainsString('<lastmod>', $response->getContent());
    }

    public function test_old_typo_category_url_permanently_redirects_to_the_corrected_one(): void
    {
        Product::factory()->create(['category' => 'High Performance PC']);

        $response = $this->get('/store/category/High%20Perfomance%20PC');

        $response->assertStatus(301);
        $response->assertRedirect(route('products.category', ['category' => 'High Performance PC']));
    }
}
