<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/*
| The site is a client-side-rendered SPA, so these tags matter in the RAW
| HTML a crawler receives on the first pass - not after React hydrates.
| Every assertion therefore reads $response->getContent() directly.
 */
class SeoHeadTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_and_about_return_200_with_different_titles_in_raw_html(): void
    {
        $home = $this->get('/');
        $home->assertOk();
        $about = $this->get('/about');
        $about->assertOk();

        $homeTitle = $this->extractTitle($home->getContent());
        $aboutTitle = $this->extractTitle($about->getContent());

        $this->assertNotSame('', $homeTitle, 'Home page raw HTML has no <title>.');
        $this->assertNotSame('', $aboutTitle, 'About page raw HTML has no <title>.');
        $this->assertNotSame($homeTitle, $aboutTitle, 'Home and About share the same raw <title>.');
    }

    public function test_canonical_link_is_present_and_equals_the_page_url(): void
    {
        $response = $this->get('/about');
        $response->assertOk();

        $canonical = $this->extractCanonical($response->getContent());

        $this->assertNotSame('', $canonical, 'No <link rel="canonical"> in raw HTML.');
        $this->assertSame(url('/about'), $canonical);
    }

    public function test_canonical_link_ignores_the_query_string(): void
    {
        $response = $this->get('/about?utm_source=newsletter&utm_medium=email');
        $response->assertOk();

        $this->assertSame(url('/about'), $this->extractCanonical($response->getContent()));
    }

    public function test_og_title_matches_the_title_tag(): void
    {
        foreach (['/', '/about', '/services', '/blog', '/store'] as $uri) {
            $response = $this->get($uri);
            $response->assertOk();

            $html = $response->getContent();

            $this->assertSame(
                $this->extractTitle($html),
                $this->extractMetaContent($html, 'og:title'),
                "og:title does not match <title> on {$uri}."
            );
        }
    }

    public function test_blog_post_raw_html_title_contains_the_post_title(): void
    {
        $post = Post::factory()->create([
            'title' => 'Mapping Flood Risk with Sentinel-2',
            'published_at' => now()->subDay(),
        ]);

        $response = $this->get('/blog/'.$post->slug);
        $response->assertOk();

        $this->assertStringContainsString(
            e($post->title),
            $this->extractTitle($response->getContent())
        );
    }

    public function test_product_raw_html_title_contains_the_product_name(): void
    {
        $product = Product::factory()->create([
            'name' => 'Rhino GPS Fleet Tracker',
        ]);

        $response = $this->get('/store/'.$product->slug);
        $response->assertOk();

        $this->assertStringContainsString(
            e($product->name),
            $this->extractTitle($response->getContent())
        );
    }

    private function extractTitle(string $html): string
    {
        preg_match('~<title>(.*?)</title>~s', $html, $matches);

        return $matches[1] ?? '';
    }

    private function extractCanonical(string $html): string
    {
        preg_match('~<link rel="canonical" href="([^"]*)">~', $html, $matches);

        return $matches[1] ?? '';
    }

    private function extractMetaContent(string $html, string $property): string
    {
        preg_match('~<meta property="'.preg_quote($property, '~').'" content="([^"]*)">~', $html, $matches);

        return $matches[1] ?? '';
    }
}
