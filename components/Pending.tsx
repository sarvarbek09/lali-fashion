// Data the house has not supplied yet: shown and labelled, never hidden or invented.
// block = the Warm Stone 4:5 placeholder; otherwise inline text.
export function Pending({ label, block = false }: { label: string; block?: boolean }) {
  return <span className={block ? 'pending' : 'pending-text'} data-pending>{label}</span>;
}
