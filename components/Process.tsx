import { steps } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="section container reveal" aria-labelledby="process-title">
      <h2 id="process-title" className="section-title">
        طريقة الشغل
      </h2>
      <div className="process-track" aria-label="خطوات العمل">
        {steps.map((s) => (
          <div key={s.title} className="process-step">
            <span className="step-dot" aria-hidden="true" />
            <p className="step-title">{s.title}</p>
            <p className="step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}