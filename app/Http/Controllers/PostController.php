<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Inertia\Inertia;
use Illuminate\Support\Str;
use League\CommonMark\Environment\Environment;
use League\CommonMark\Extension\CommonMark\CommonMarkCoreExtension;
use League\CommonMark\Extension\ExternalLink\ExternalLinkExtension;
use League\CommonMark\Extension\GithubFlavoredMarkdownExtension;
use League\CommonMark\MarkdownConverter;

class PostController extends Controller
{
    private MarkdownConverter $markdown;

    public function __construct()
    {
        $environment = new Environment([
            /*
             * Post bodies are authored in the admin panel and rendered with
             * {!! !!}, so the parser is the security boundary. 'escape'
             * neutralises any raw tag - a stray "<" in a code sample becomes
             * visible text rather than disappearing, and neither setting can
             * emit an executable element.
             */
            'html_input' => 'escape',
            'allow_unsafe_links' => false,

            // Bounds the work a single post can force the parser to do.
            'max_nesting_level' => 25,
        ]);

        $environment->addExtension(new CommonMarkCoreExtension);
        $environment->addExtension(new GithubFlavoredMarkdownExtension);
        $environment->addExtension(new ExternalLinkExtension([
            'open_in_new_window' => true,
            'nofollow' => true,
            'noopener' => true,
        ]));

        $this->markdown = new MarkdownConverter($environment);
    }

    public function index()
    {
        // Scoped to published posts: an admin draft is a draft, not a page.
        $posts = Post::query()
            ->published()
            ->latest('published_at')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Post $post) => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt ?? Str::limit(strip_tags($post->content), 140),
                'image_url' => $post->image_url,
                'published_at' => $post->published_at?->toIso8601String(),
                'published_at_human' => $post->published_at?->format('M d, Y'),
                'reading_time' => $this->readingTime((string) $post->content),
            ]);

        return Inertia::render('Posts/Index', ['posts' => $posts]);
    }

    public function show(Post $post)
    {
        abort_unless($post->isPublished(), 404);

        // Admin content arrives with literal "\n" from some editors; undo that
        // before handing it to the markdown parser.
        $source = str_replace(['\\n', "\r\n"], "\n", (string) $post->content);

        // The parser runs with html_input=escape and allow_unsafe_links=false,
        // so this HTML is safe to render unescaped in the React page.
        $contentHtml = $this->markdown->convert($source)->getContent();

        $relatedPosts = Post::query()
            ->published()
            ->where('id', '!=', $post->id)
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Post $related) => [
                'id' => $related->id,
                'title' => $related->title,
                'slug' => $related->slug,
                'excerpt' => $related->excerpt ?? Str::limit(strip_tags((string) $related->content), 120),
                'image_url' => $related->image_url,
                'published_at' => $related->published_at?->toIso8601String(),
                'published_at_human' => $related->published_at?->format('M d, Y'),
                'reading_time' => $this->readingTime((string) $related->content),
            ])
            ->all();

        return Inertia::render('Posts/Show', [
            'post' => [
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'image_url' => $post->image_url,
                'published_at' => $post->published_at?->toIso8601String(),
                'published_at_human' => $post->published_at?->format('F d, Y'),
                'reading_time' => $this->readingTime($source),
                'content_html' => $contentHtml,
            ],
            'relatedPosts' => $relatedPosts,
        ]);
    }

    public function feed()
    {
        $posts = Post::query()
            ->published()
            ->latest('published_at')
            ->limit(25)
            ->get()
            ->map(fn (Post $post) => [
                'title' => $post->title,
                'url' => route('posts.show', $post),
                'description' => $post->excerpt ?? Str::limit(strip_tags((string) $post->content), 240),
                'pub_date' => $post->published_at?->toRssString(),
                'guid' => route('posts.show', $post),
            ]);

        $xml = view('feed', [
            'posts' => $posts,
            'lastBuildDate' => optional($posts->first())['pub_date'] ?? now()->toRssString(),
        ])->render();

        return response($xml, 200, ['Content-Type' => 'application/rss+xml; charset=utf-8']);
    }

    private function readingTime(string $content): int
    {
        $words = str_word_count(strip_tags($content));

        return max(1, (int) ceil($words / 200));
    }
}
