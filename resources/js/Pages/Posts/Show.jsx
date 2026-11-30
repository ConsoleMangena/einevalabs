import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';

export default function PostShow({ post }) {
  return (
    <App>
      <Head
        title={post.title}
        description={post.excerpt || undefined}
      >
        <link rel="canonical" href={`https://eineva.co.zw/blog/${post.slug}`} />
        <meta property="og:url" content={`https://eineva.co.zw/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt || undefined} />
        {post.image_url && <meta property="og:image" content={post.image_url} />}
      </Head>

      <div className="article-container">
        <Link href="/blog" className="back-link">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" style={{ width: 20, height: 20, marginRight: 8 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Blog
        </Link>

        <article>
          <header className="article-header">
            {post.image_url && <img src={post.image_url} alt={post.title} className="article-image" />}
            <time className="article-date" dateTime={post.published_at}>
              {post.published_at_human}
            </time>
            <h1 className="article-title">{post.title}</h1>
          </header>

          {/* content_html comes from the CommonMark converter configured with
              html_input=escape and allow_unsafe_links=false, so no raw tag or
              javascript: URL can reach this string. The parser is the security
              boundary here. */}
          <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content_html }} />
        </article>
      </div>
    </App>
  );
}
