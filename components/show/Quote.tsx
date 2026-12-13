import './show.css';

/** Lali's words on the Gold of Bukhara (sections/show.ts, sourced from the house's own caption), on ink. */
export function Quote({ lines, by }: { lines: string[]; by: string }) {
  return (
    <section className="qt" data-tone="dark">
      <figure>
        <blockquote>{lines.map((p) => <p key={p}>{p}</p>)}</blockquote>
        <figcaption>{by}</figcaption>
      </figure>
    </section>
  );
}
