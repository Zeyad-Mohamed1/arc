import Image from "next/image";
import { founderEn, founderLine, values, visionQuote } from "@/lib/content";

export function Why() {
  return (
    <section id="why" className="section container reveal" aria-labelledby="why-title">
      <h2 id="why-title" className="section-title">
        ليه ARC
      </h2>
      <div className="why-layout">
        <div className="why-visual">
          <Image
            src="/images/work-4.jpg"
            alt="مصلّى منزلي — تصميم ARC"
            width={339}
            height={423}
            sizes="(min-width: 900px) 40vw, 100vw"
          />
        </div>
        <div>
          <div className="values-list">
            {values.map((v) => (
              <div key={v.num} className="value-item">
                <span className="value-num" aria-hidden="true">
                  {v.num}
                </span>
                <div>
                  <strong>{v.title}</strong>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
          <blockquote className="pull-quote">{visionQuote}</blockquote>
          <p className="founder-line">
            {founderLine} — <bdi dir="ltr">{founderEn}</bdi>
          </p>
        </div>
      </div>
    </section>
  );
}