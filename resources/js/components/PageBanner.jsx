import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

/* Shared full-bleed matte jet black banner for all inner pages.
   Pairs with the sleek glass topbar and full-bleed dark footer. */
export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  backHref,
  backLabel,
  action,
}) {
  return (
    <section className="el-page-banner">
      <div className="el-page-banner-glow" aria-hidden="true" />
      <div className="el-page-banner-inner">
        <div className="el-page-banner-copy">
          {backHref && (
            <Link href={backHref} className="el-banner-back">
              <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
              {backLabel || 'Back'}
            </Link>
          )}
          {eyebrow && (
            <p className="el-banner-eyebrow">
              <span className="el-dot" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="el-page-banner-title">{title}</h1>
          {subtitle && <p className="el-page-banner-sub">{subtitle}</p>}
        </div>
        {action && <div className="el-page-banner-action">{action}</div>}
      </div>
    </section>
  );
}
