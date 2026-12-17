import { faq } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="section container reveal faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="section-title">
        أسئلة شائعة
      </h2>
      {faq.map((item) => (
        <details key={item.q}>
          <summary>
            <span>{item.q}</span>
            <span className="faq-indicator" aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}