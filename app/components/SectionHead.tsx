/** Every section opens the same way: its name, and one line on what is in it. */
export default function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="section-head">
      <h2 id={id} className="h2">
        {title}
      </h2>
      {note && <p className="muted lead max-w-[32em]">{note}</p>}
    </div>
  );
}
