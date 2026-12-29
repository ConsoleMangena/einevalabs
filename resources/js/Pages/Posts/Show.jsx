import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';

export default function PostShow({ post }) {
  return (
    <App
      hero={
        <PageBanner
          backHref="/blog"
          backLabel="Back to Blog"
          eyebrow={post.published_at_human}
          title={post.title}
        />
      }
    >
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
        <article>
          {post.image_url && (
            <header className="article-header" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <img src={post.image_url} alt={post.title} className="article-image" />
            </header>
          )}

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
