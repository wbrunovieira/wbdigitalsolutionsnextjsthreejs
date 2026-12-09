import styles from './TreinoAliado.module.css';

// Endless modality ribbon: the list is rendered twice so the -50% translate loops seamlessly.
// The duplicate is aria-hidden; with reduced motion it stays still and the first copy remains readable.
export default function TaRibbon({ items }: { items: string[] }) {
  const row = (hidden: boolean) =>
    items.map((label) => (
      <li
        key={`${hidden ? 'b' : 'a'}-${label}`}
        aria-hidden={hidden || undefined}
        className="mx-2 shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm font-semibold text-[#ddeef3]/85"
      >
        {label}
      </li>
    ));
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#122a30]/60 py-4">
      <ul className={`${styles.track} list-none`}>
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
