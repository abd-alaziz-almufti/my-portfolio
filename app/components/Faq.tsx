/** Questions clients ask, with the answers in plain sight. */
export default function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <div key={item.question}>
          <h3 className="h4">{item.question}</h3>
          <p className="muted mt-2">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
