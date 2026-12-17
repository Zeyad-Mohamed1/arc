import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="section container reveal" aria-labelledby="services-title">
      <h2 id="services-title" className="section-title">
        الخدمات
      </h2>
      <div className="services-grid">
        {services.map((s) => (
          <article key={s.num} className="service-card">
            <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={s.icon} />
              {s.num === "03" && <rect x="9" y="3" width="6" height="2" rx="0.5" />}
              {s.num === "04" && <path d="M9 12l2 2 4-4" />}
            </svg>
            <div className="service-num">{s.num}</div>
            <h3 className="service-ar">{s.ar}</h3>
            <p className="service-en">{s.en}</p>
            <p className="service-line">{s.line}</p>
          </article>
        ))}
      </div>
    </section>
  );
}