import { Head, Link } from '@inertiajs/react';
import { Rss } from 'lucide-react';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';
import Pagination from '@/components/Pagination';

export default function PostsIndex({ posts }) {
  return (
    <App
      hero={
        <PageBanner
          eyebrow="Engineering Notes"
          title="Field Notes & Blog"
          subtitle="Notes across software engineering, cybersecurity, open-source GIS, satellite remote sensing, and fleet telemetry."
        />
      }
    >
      <Head
        title="Field Notes & Blog | EINEVA Labs Engineering Articles"
        description="Engineering notes across software, cybersecurity, GIS configuration, Sentinel-2 remote sensing, and fleet tracking from EINEVA Labs."
      >
        <link rel="canonical" href="https://eineva.co.zw/blog" />
        <link rel="alternate" type="application/rss+xml" title="EINEVA Labs RSS Feed" href="https://eineva.co.zw/blog/feed.xml" />
        <meta property="og:url" content="https://eineva.co.zw/blog" />
        <meta property="og:title" content="Field Notes & Blog - EINEVA Labs" />
        <meta property="og:description" content="Engineering notes across software, cybersecurity, GIS, remote sensing, and fleet telemetry from EINEVA Labs." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-blog.png" />
      </Head>

      <div className="blog-container">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
          <a
            href="/blog/feed.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--color-text-dim)',
              textDecoration: 'none',
            }}
          >
            <Rss size={14} aria-hidden="true" style={{ color: 'var(--color-red-bright)' }} />
            RSS Feed
          </a>
        </div>

        <div className="posts-grid">
          {posts.data.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--color-text-dim)', padding: '4rem', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ color: 'var(--color-heading)' }}>No posts published yet.</h3>
              <p>Check back soon for our latest research.</p>
            </div>
          )}
          {posts.data.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="post-card">
              {post.image_url ? (
                <img src={post.image_url} alt={post.title} className="post-card-image" loading="lazy" />
              ) : (
                <div className="post-card-image post-card-image--placeholder" aria-hidden="true">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                </div>
              )}
              <div className="post-card-body">
                <p className="post-date">
                  <time dateTime={post.published_at}>{post.published_at_human}</time>
                  {post.reading_time && (
                    <span> · {post.reading_time} min read</span>
                  )}
                </p>
                <h2 className="post-heading">{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <span className="read-more">
                  Read Article
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Pagination paginator={posts} />
      </div>
    </App>
  );
}
