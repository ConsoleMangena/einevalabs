import { Head, Link } from '@inertiajs/react';
import App from '@/Layouts/App';
import Pagination from '@/components/Pagination';

export default function PostsIndex({ posts }) {
  return (
    <App>
      <Head
        title="Blog"
        description="Cybersecurity research, threat intelligence and security engineering writing from EINEVA Labs."
      >
        <link rel="canonical" href="https://eineva.co.zw/blog" />
        <meta property="og:url" content="https://eineva.co.zw/blog" />
        <meta property="og:title" content="Blog - EINEVA Labs" />
        <meta property="og:description" content="Cybersecurity research, threat intelligence and field notes from EINEVA Labs." />
        <meta property="og:image" content="https://eineva.co.zw/assets/images/og/og-blog.png" />
      </Head>

      <div className="blog-container">
        <div className="blog-header">
          <h1 className="blog-title">Our Blog</h1>
          <p className="blog-subtitle">Cybersecurity research, threat intelligence and field notes.</p>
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
