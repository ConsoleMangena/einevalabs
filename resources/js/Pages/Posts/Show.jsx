import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import App from '@/Layouts/App';
import PageBanner from '@/components/PageBanner';

export default function PostShow({ post, relatedPosts = [], previousPost = null, nextPost = null }) {
  const [copied, setCopied] = useState(false);
  const [copyAnnouncement, setCopyAnnouncement] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const news = useForm({ email: '', botcheck: '' });
  const subscribe = (e) => {
    e.preventDefault();
    news.post('/newsletter/subscribe', {
      preserveScroll: true,
      onSuccess: () => {
        news.reset();
        setSubscribed(true);
      },
    });
  };

  const articleUrl = `https://eineva.co.zw/blog/${post.slug}`;
  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(articleUrl);

  const announceCopied = () => {
    setCopied(true);
    setCopyAnnouncement('Link copied to clipboard');
    setTimeout(() => {
      setCopied(false);
      setCopyAnnouncement('');
    }, 2000);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      announceCopied();
    } catch {
      /* Clipboard API unavailable (insecure context, old browser, denied
         permission): fall back to the legacy execCommand path before giving
         up. The old empty catch failed silently. */
      const textarea = document.createElement('textarea');
      textarea.value = articleUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let fallbackOk = false;
      try {
        fallbackOk = document.execCommand('copy');
      } catch {
        fallbackOk = false;
      }
      document.body.removeChild(textarea);
      if (fallbackOk) {
        announceCopied();
      } else {
        setCopyAnnouncement('Copying the link failed');
        toast.error('Could not copy the link. Copy it from the address bar instead.');
      }
    }
  };

  const eyebrow = post.reading_time
    ? `${post.published_at_human} · ${post.reading_time} min read`
    : post.published_at_human;

  return (
    <App
      hero={
        <PageBanner
          backHref="/blog"
          backLabel="Back to Blog"
          eyebrow={eyebrow}
          title={post.title}
        />
      }
    >
      {/* All og/twitter/canonical/JSON-LD tags are rendered server-side
          (app.blade.php + the backend head work); only the title stays here. */}
      <Head title={`${post.title} | EINEVA Labs`} />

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

        {/* Previous/next post navigation (previousPost/nextPost props from
            PostController@show: previous = older, next = newer). */}
        {(previousPost || nextPost) && (
          <nav
            aria-label="Post navigation"
            className="flex flex-wrap items-center gap-3"
            style={{
              marginTop: '2.5rem',
              paddingTop: '1.25rem',
              borderTop: 'var(--hairline)',
              justifyContent: 'space-between',
            }}
          >
            {previousPost ? (
              <Link
                href={`/blog/${previousPost.slug}`}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', textDecoration: 'none' }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-dim)' }}>
                  ← Older
                </span>
                <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-red-bright)' }}>
                  {previousPost.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                  textDecoration: 'none',
                  textAlign: 'right',
                  marginLeft: 'auto',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-dim)' }}>
                  Newer →
                </span>
                <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-red-bright)' }}>
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {/* Share bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.25rem',
            borderTop: 'var(--hairline)',
          }}
        >
          <span className="inline-flex items-center gap-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text-dim)' }}>
            <Share2 size={14} aria-hidden="true" />
            Share this article
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="m-pill m-pill--ghost"
              style={{ height: 34, padding: '0 0.85rem', fontSize: '0.8rem' }}
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="m-pill m-pill--ghost"
              style={{ height: 34, padding: '0 0.85rem', fontSize: '0.8rem' }}
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={copyLink}
              className="m-pill m-pill--ghost"
              style={{ height: 34, padding: '0 0.85rem', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              {copied ? (
                <>
                  <Check size={13} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  Copy link
                </>
              )}
            </button>
            {/* Visually hidden live region: the "Copied" label swap alone is
                silent for screen readers. */}
            <span className="sr-only" aria-live="polite">
              {copyAnnouncement}
            </span>
          </div>
        </div>

        {/* Newsletter CTA */}
        <section
          style={{
            marginTop: '2.5rem',
            padding: '2rem',
            border: 'var(--hairline)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-bg-sunken)',
          }}
        >
          <p className="m-eyebrow" style={{ marginBottom: '0.5rem' }}>Newsletter</p>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--color-ink)' }}>
            Enjoyed this field note?
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-dim)', marginBottom: '1.25rem', maxWidth: '52ch' }}>
            Get occasional engineering notes on software, cybersecurity, GIS, and remote sensing. No spam.
          </p>
          <form onSubmit={subscribe} aria-label="Subscribe to newsletter" className="flex flex-wrap gap-2">
            <div className="min-w-0 flex-1" style={{ minWidth: 220 }}>
              <label className="sr-only" htmlFor="post-newsletter-email">Email address</label>
              <input
                id="post-newsletter-email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                required
                value={news.data.email}
                onChange={(e) => {
                  news.setData('email', e.target.value);
                  setSubscribed(false);
                }}
                aria-invalid={news.errors.email ? true : undefined}
                aria-describedby={news.errors.email ? 'post-newsletter-error' : undefined}
                className="w-full border px-3 py-2 text-[0.9rem] outline-none"
                style={{
                  background: 'var(--color-bg-card)',
                  borderColor: news.errors.email ? 'var(--color-red-bright)' : 'var(--color-border-hover)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-text)',
                }}
              />
              {news.errors.email && (
                <p
                  id="post-newsletter-error"
                  role="alert"
                  style={{ marginTop: '0.4rem', marginBottom: 0, fontSize: '0.82rem', color: 'var(--color-red-bright)' }}
                >
                  {news.errors.email}
                </p>
              )}
            </div>
            <input type="checkbox" name="botcheck" className="hidden" readOnly tabIndex={-1} aria-hidden="true" />
            <button type="submit" className="m-cta m-cta--red" disabled={news.processing}>
              {news.processing ? 'Subscribing…' : 'Subscribe'}
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </form>
          {subscribed && (
            <p
              role="status"
              style={{ marginTop: '0.9rem', marginBottom: 0, fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-ink)' }}
            >
              Subscribed — check your inbox.
            </p>
          )}
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: 'var(--hairline)' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--color-ink)' }}>More field notes</h2>
              <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold no-underline" style={{ color: 'var(--color-red-bright)' }}>
                All articles
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '1.25rem',
                    border: 'var(--hairline)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-card)',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-dim)', marginBottom: '0.5rem' }}>
                    {related.published_at_human} · {related.reading_time} min read
                  </p>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-ink)' }}>
                    {related.title}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--color-text-dim)', marginBottom: '0.75rem' }}>
                    {related.excerpt}
                  </p>
                  <span style={{ marginTop: 'auto', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-red-bright)' }}>
                    Read article →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </App>
  );
}
