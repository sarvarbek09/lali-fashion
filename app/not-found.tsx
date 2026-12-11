import TLink from '@/components/TLink';

export default function NotFound() {
  return (
    <section className="page-top wrap nf">
      <h1 className="page-h">Lost thread.</h1>
      <p>This page is not in the house. <TLink className="u" href="/">Back to LALI</TLink></p>
    </section>
  );
}
