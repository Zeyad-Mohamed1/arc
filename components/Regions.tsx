import Link from "next/link";
import type { CSSProperties } from "react";
import { CONTACT } from "@/lib/content";

const pinIcon = (
  <svg
    className="ar-ico"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export function Regions() {
  return (
    <section id="regions" className="section container reveal" aria-labelledby="regions-title">
      <p className="section-eyebrow">SERVICE AREAS</p>
      <h2 id="regions-title" className="section-title">
        المناطق اللي بنشتغل فيها
      </h2>
      <p className="ar-lead">
        من المقر الرئيسي في مدينة السادات لأرقى أحياء القاهرة الكبرى — نفس الفريق
        ونفس معايير التنفيذ في كل موقع.
      </p>
      <div className="ar-featured">
        <article
          className="ar-feat"
          style={
            {
              ["--bg" as string]: "url('/images/work-1.jpg')",
            } as CSSProperties
          }
        >
          <span className="ar-badge">
            <svg
              className="ar-ico"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 11 12 4l9 7" />
              <path d="M5 10v10h14V10" />
              <path d="M10 20v-5h4v5" />
            </svg>{" "}
            المقر الرئيسي
          </span>
          <h3>مدينة السادات</h3>
          <p className="ar-en display-en">Sadat City · HQ</p>
          <p>المنطقة 11، حي السابع عمارات — معاينة سريعة وفريق قريب من موقعك.</p>
        </article>
        <article
          className="ar-feat"
          style={
            {
              ["--bg" as string]: "url('/images/work-3.jpg')",
            } as CSSProperties
          }
        >
          <span className="ar-badge">{pinIcon} غرب القاهرة</span>
          <h3>الشيخ زايد</h3>
          <p className="ar-en display-en">Sheikh Zayed</p>
          <p>فلل وشقق فاخرة — تصميم وتنفيذ وإشراف من المخطط للتسليم.</p>
        </article>
      </div>
      <ul className="ar-grid" aria-label="مناطق أخرى">
        {[
          ["السادس من أكتوبر", "6th of October", "غرب القاهرة"],
          ["المعادي", "Maadi", "جنوب القاهرة"],
          ["زهراء المعادي", "Zahraa El Maadi", "جنوب القاهرة"],
          ["القطامية", "Katameya", "القاهرة الجديدة"],
        ].map(([ar, en, reg]) => (
          <li key={ar} className="ar-card">
            <span className="ar-ico-wrap">{pinIcon}</span>
            <span className="ar-txt">
              <strong>{ar}</strong>
              <span className="ar-en display-en">{en}</span>
            </span>
            <span className="ar-reg">{reg}</span>
          </li>
        ))}
      </ul>
      <Link className="ar-cta" href={CONTACT.waBase} target="_blank" rel="noopener">
        <span>
          منطقتك مش في القائمة؟ <b>اسألنا على واتساب</b>
        </span>
        <svg
          className="ar-arrow"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </Link>
    </section>
  );
}