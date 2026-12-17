import Image from "next/image";
import Link from "next/link";
import { CONTACT, founderEn, founderLine } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="ft-grid">
        <div className="ft-brand">
          <Image
            src="/images/arc-logo.png"
            alt="ARC — Architecture Refinement Creativity"
            className="footer-logo"
            width={180}
            height={94}
          />
          <p>
            تصميم داخلي وتشطيبات فاخرة من المخطط للتسليم — مدينة السادات والقاهرة
            الكبرى، منذ <bdi dir="ltr">2020</bdi>.
          </p>
          <FooterSocial />
        </div>
        <nav className="ft-col" aria-label="روابط الصفحة">
          <h4>روابط سريعة</h4>
          <ul>
            <li>
              <Link href="#showcase">
                جولة <bdi>3D</bdi>
              </Link>
            </li>
            <li>
              <Link href="#works">أعمالنا</Link>
            </li>
            <li>
              <Link href="#services">الخدمات</Link>
            </li>
            <li>
              <Link href="#process">طريقة الشغل</Link>
            </li>
            <li>
              <Link href="#regions">المناطق</Link>
            </li>
            <li>
              <Link href="#faq">أسئلة شائعة</Link>
            </li>
          </ul>
        </nav>
        <div className="ft-col">
          <h4>خدماتنا</h4>
          <ul>
            <li>التصميم الداخلي</li>
            <li>التعديلات المعمارية</li>
            <li>التشطيبات الفندقية</li>
            <li>الإشراف الهندسي المتكامل</li>
          </ul>
        </div>
        <div className="ft-col">
          <h4>تواصل معنا</h4>
          <ul className="ft-contact">
            <li>
              <Link href={CONTACT.tel}>
                <svg
                  className="ci-ico"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
                <bdi dir="ltr">{CONTACT.phoneDisplay}</bdi>
              </Link>
            </li>
            <li>
              <Link href={CONTACT.waBase} target="_blank" rel="noopener">
                <WhatsAppIcon className="ci-ico" /> واتساب مباشر
              </Link>
            </li>
            <li>
              <span>
                <svg
                  className="ci-ico"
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
                {CONTACT.address}
              </span>
            </li>
          </ul>
          <Link href="#booking" className="btn btn-gold ft-btn">
            احجز معاينة
          </Link>
        </div>
      </div>
      <div className="ft-bottom">
        <p>
          <bdi dir="ltr">© 2026 ARC</bdi> ·{" "}
          <span className="display-en">Architecture · Refinement · Creativity</span>
        </p>
        <p>
          {founderLine} — <bdi dir="ltr">{founderEn}</bdi>
        </p>
        <p>
          صور &quot;قبل&quot; من{" "}
          <a href="https://unsplash.com" target="_blank" rel="noopener">
            Unsplash
          </a>
        </p>
      </div>
    </footer>
  );
}

function FooterSocial() {
  return (
    <div className="ci-social" aria-label="تابعنا">
      <Link href={CONTACT.waBase} target="_blank" rel="noopener" aria-label="واتساب">
        <WhatsAppIcon className="ci-ico" />
      </Link>
      <Link
        href={CONTACT.instagram}
        target="_blank"
        rel="noopener"
        aria-label="إنستغرام arqinterior941"
      >
        <svg
          className="ci-ico"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".9" fill="currentColor" />
        </svg>
      </Link>
      <Link
        href={CONTACT.facebook}
        target="_blank"
        rel="noopener"
        aria-label="فيسبوك ARC.LUXURY.INTERIORS"
      >
        <svg
          className="ci-ico"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z" />
        </svg>
      </Link>
    </div>
  );
}