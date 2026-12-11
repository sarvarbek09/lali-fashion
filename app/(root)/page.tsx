import { href, t } from '@/lib/i18n';

// Static export has no server redirects: meta refresh, plus a script for speed, plus a link if both are blocked.
export default function RootRedirect() {
  const to = href('en', '/');
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)})` }} />
      <p className="wrap">
        <a href={to}>{t('en').root.continue}</a>
      </p>
    </>
  );
}
