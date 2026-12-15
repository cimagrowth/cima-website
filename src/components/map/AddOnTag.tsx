/** Small "Add-on" tag beside an eyebrow or a card title. */
export default function AddOnTag({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em] ${
        dark ? "bg-white/15 text-paper" : "bg-mist text-teal"
      }`}
    >
      Add-on
    </span>
  );
}
