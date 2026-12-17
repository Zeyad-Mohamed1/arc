"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useRef } from "react";
import { CONTACT, founderEn, services } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

const phoneRe = /^(?:\+20|0)1[0125]\d{8}$/;

const unitTypes = [
  { value: "شقة", icon: UnitAptIcon },
  { value: "فيلا", icon: UnitVillaIcon },
  { value: "تجاري", icon: UnitCommercialIcon },
  { value: "إداري", icon: UnitOfficeIcon },
] as const;

const bookingSteps = [
  "نستلم طلبك على واتساب",
  "نتفق على ميعاد المعاينة",
  "معاينة الموقع وفهم احتياجك",
] as const;

function normalizePhone(raw: string) {
  return raw.replace(/[\s-]/g, "");
}

function unitInputId(value: string) {
  const slug: Record<string, string> = {
    شقة: "apt",
    فيلا: "villa",
    تجاري: "commercial",
    إداري: "office",
  };
  return `unit-${slug[value] ?? value}`;
}

export function Booking() {
  const formRef = useRef<HTMLFormElement>(null);

  const setRadioGroupInvalid = (group: Element | null, invalid: boolean) => {
    if (!group) return;
    group.classList.toggle("invalid", invalid);
    const radios = group.querySelectorAll<HTMLInputElement>(
      'input[type="radio"][name="unit"]',
    );
    radios.forEach((radio) => {
      radio.setAttribute("aria-invalid", invalid ? "true" : "false");
      if (invalid) {
        radio.setAttribute("aria-describedby", "err-unit");
      } else {
        radio.removeAttribute("aria-describedby");
      }
    });
  };

  const setFieldInvalid = (field: HTMLElement, invalid: boolean) => {
    if (
      field instanceof HTMLInputElement &&
      field.type === "radio" &&
      field.name === "unit"
    ) {
      setRadioGroupInvalid(field.closest(".form-group"), invalid);
      return;
    }

    const group = field.closest(".form-group");
    if (!group) return;
    group.classList.toggle("invalid", invalid);
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLSelectElement ||
      field instanceof HTMLTextAreaElement
    ) {
      field.setAttribute("aria-invalid", invalid ? "true" : "false");
      const errId = field.id ? `err-${field.id}` : null;
      if (invalid && errId) {
        field.setAttribute("aria-describedby", errId);
      } else {
        field.removeAttribute("aria-describedby");
      }
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    let valid = true;
    let firstInvalid: HTMLElement | null = null;
    const summary = form.querySelector("#form-errors");
    if (summary instanceof HTMLElement) {
      summary.textContent = "";
      summary.classList.remove("visible");
    }

    const nameEl = form.querySelector("#name") as HTMLInputElement;
    nameEl.value = nameEl.value.trim();
    if (!nameEl.value) {
      setFieldInvalid(nameEl, true);
      valid = false;
      if (!firstInvalid) firstInvalid = nameEl;
    } else setFieldInvalid(nameEl, false);

    const phone = form.querySelector("#phone") as HTMLInputElement;
    const phoneNorm = normalizePhone(phone.value);
    if (!phoneRe.test(phoneNorm)) {
      setFieldInvalid(phone, true);
      valid = false;
      if (!firstInvalid) firstInvalid = phone;
    } else {
      setFieldInvalid(phone, false);
      phone.value = phoneNorm;
    }

    const areaEl = form.querySelector("#area") as HTMLSelectElement;
    if (!areaEl.value) {
      setFieldInvalid(areaEl, true);
      valid = false;
      if (!firstInvalid) firstInvalid = areaEl;
    } else setFieldInvalid(areaEl, false);

    const unitChecked = form.querySelector(
      'input[name="unit"]:checked',
    ) as HTMLInputElement | null;
    const firstUnit = form.querySelector(
      'input[name="unit"]',
    ) as HTMLInputElement;
    if (!unitChecked) {
      setFieldInvalid(firstUnit, true);
      valid = false;
      if (!firstInvalid) firstInvalid = firstUnit;
    } else setFieldInvalid(unitChecked, false);

    const sqmEl = form.querySelector("#sqm") as HTMLInputElement;
    if (
      sqmEl.value !== "" &&
      (Number(sqmEl.value) < 20 || !Number.isFinite(Number(sqmEl.value)))
    ) {
      setFieldInvalid(sqmEl, true);
      valid = false;
      if (!firstInvalid) firstInvalid = sqmEl;
    } else setFieldInvalid(sqmEl, false);

    const serviceEl = form.querySelector("#service") as HTMLSelectElement;
    if (!serviceEl.value) {
      setFieldInvalid(serviceEl, true);
      valid = false;
      if (!firstInvalid) firstInvalid = serviceEl;
    } else setFieldInvalid(serviceEl, false);

    if (!valid) {
      if (summary instanceof HTMLElement) {
        summary.textContent = "راجع الحقول المميزة وأكمل البيانات المطلوبة.";
        summary.classList.add("visible");
      }
      firstInvalid?.focus();
      return;
    }

    const lines = [
      "طلب معاينة — ARC",
      `الاسم: ${nameEl.value}`,
      `الموبايل: ${phone.value}`,
      `المنطقة: ${areaEl.value}`,
      `نوع الوحدة: ${unitChecked!.value}`,
    ];
    const sqm = sqmEl.value;
    if (sqm) lines.push(`المساحة: ${sqm} م²`);
    lines.push(`الخدمة: ${serviceEl.value}`);
    const notes = (form.querySelector("#notes") as HTMLTextAreaElement).value;
    if (notes) lines.push(`ملاحظات: ${notes}`);

    window.open(
      `${CONTACT.waBase}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener",
    );
  };

  const onInput = (el: EventTarget | null) => {
    if (!(el instanceof HTMLElement)) return;
    setFieldInvalid(el, false);
    formRef.current
      ?.querySelector("#form-errors")
      ?.classList.remove("visible");
  };

  const ctaWaves = [
    "M0,50 Q200,20 400,55 T800,40 T1200,60",
    "M0,100 Q150,130 350,90 T650,115 T950,85 T1200,105",
    "M0,150 Q300,120 500,160 T900,140 T1200,155",
    "M0,200 Q100,230 300,190 T600,215 T1000,185 T1200,205",
    "M0,250 Q250,220 450,260 T750,235 T1200,255",
    "M0,300 Q180,330 380,285 T680,310 T1100,275 T1200,295",
    "M0,350 Q320,320 520,360 T820,340 T1200,355",
    "M0,80 Q400,110 600,70 T1000,95 T1200,75",
    "M0,180 Q220,150 420,190 T720,165 T1200,185",
    "M0,280 Q280,310 480,265 T780,295 T1200,270",
    "M0,120 Q120,90 280,125 T560,100 T880,130 T1200,115",
    "M0,220 Q350,250 550,210 T850,240 T1200,225",
    "M0,320 Q200,290 400,330 T700,305 T1200,325",
    "M0,60 Q300,90 500,50 T800,75 T1200,55",
    "M0,160 Q240,130 440,170 T740,145 T1200,165",
    "M0,260 Q400,290 600,250 T900,275 T1200,255",
    "M0,360 Q150,330 350,370 T650,345 T1200,365",
    "M0,40 Q180,70 380,35 T680,60 T1200,45",
    "M0,140 Q320,170 520,130 T820,155 T1200,140",
    "M0,380 Q260,350 460,390 T760,365 T1200,385",
  ];
  const ctaOp = [
    0.25, 0.2, 0.28, 0.18, 0.3, 0.22, 0.26, 0.16, 0.24, 0.19, 0.27, 0.21, 0.23,
    0.29, 0.17, 0.31, 0.15, 0.25, 0.2, 0.14,
  ];

  return (
    <section id="booking" className="section cta-waves reveal" aria-labelledby="booking-title">
      <svg
        className="wave-svg"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <g fill="none" stroke="#CC9D2C" strokeWidth="0.5">
          {ctaWaves.map((d, i) => (
            <path key={d} d={d} opacity={ctaOp[i]} />
          ))}
        </g>
      </svg>
      <div className="container booking-layout" style={{ position: "relative", zIndex: 1 }}>
        <div className="booking-main">
          <header className="booking-head">
            <p className="section-eyebrow display-en">BOOK A VISIT</p>
            <h2 id="booking-title" className="section-title">
              احجز معاينة
            </h2>
            <p className="booking-lead">
              ابعت بيانات مساحتك، ونتواصل معاك على واتساب لتحديد ميعاد المعاينة.
            </p>
          </header>
          <div className="booking-form-card">
            <form ref={formRef} id="wa-form" className="booking-form-grid" noValidate onSubmit={onSubmit}>
              <p
                id="form-errors"
                className="form-errors-summary form-span-full"
                aria-live="polite"
              />
              <div className="form-group">
                <label htmlFor="name">
                  الاسم <span aria-hidden="true">*</span>
                </label>
                <div className="input-icon-wrap">
                  <UserIcon className="input-ico" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    onInput={(e) => onInput(e.currentTarget)}
                  />
                </div>
                <span className="error" id="err-name">
                  من فضلك أدخل اسمك
                </span>
              </div>
              <div className="form-group">
                <label htmlFor="phone">
                  رقم الموبايل <span aria-hidden="true">*</span>
                </label>
                <div className="input-icon-wrap">
                  <PhoneIcon className="input-ico" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="010xxxxxxxx"
                    onInput={(e) => onInput(e.currentTarget)}
                  />
                </div>
                <span className="error" id="err-phone">
                  أدخل رقم موبايل مصري صحيح
                </span>
              </div>
              <div className="form-group">
                <label htmlFor="area">
                  المنطقة <span aria-hidden="true">*</span>
                </label>
                <div className="input-icon-wrap">
                  <PinIcon className="input-ico" />
                  <select
                    id="area"
                    name="area"
                    required
                    onInput={(e) => onInput(e.currentTarget)}
                    onChange={(e) => onInput(e.currentTarget)}
                    defaultValue=""
                  >
                    <option value="">اختر المنطقة</option>
                    <option>مدينة السادات</option>
                    <option>الشيخ زايد</option>
                    <option>السادس من أكتوبر</option>
                    <option>المعادي</option>
                    <option>القطامية</option>
                    <option>زهراء المعادي</option>
                    <option>أخرى</option>
                  </select>
                </div>
                <span className="error" id="err-area">
                  اختر المنطقة
                </span>
              </div>
              <div className="form-group">
                <label htmlFor="sqm">المساحة التقريبية م²</label>
                <div className="input-icon-wrap">
                  <RulerIcon className="input-ico" />
                  <input
                    type="number"
                    id="sqm"
                    name="sqm"
                    min={20}
                    placeholder="اختياري"
                    onInput={(e) => onInput(e.currentTarget)}
                  />
                </div>
                <span className="error" id="err-sqm">
                  المساحة 20 م² على الأقل عند الإدخال
                </span>
              </div>
              <fieldset className="form-group form-span-full unit-fieldset">
                <legend>
                  نوع الوحدة <span aria-hidden="true">*</span>
                </legend>
                <div className="unit-chips" role="radiogroup" aria-label="نوع الوحدة">
                  {unitTypes.map(({ value, icon: Icon }) => {
                    const id = unitInputId(value);
                    return (
                      <div key={value} className="unit-chip-item">
                        <input
                          type="radio"
                          id={id}
                          name="unit"
                          value={value}
                          className="unit-radio"
                          onChange={(e) => onInput(e.currentTarget)}
                        />
                        <label htmlFor={id} className="unit-chip">
                          <Icon className="unit-chip-ico" />
                          <span>{value}</span>
                        </label>
                      </div>
                    );
                  })}
                </div>
                <span className="error" id="err-unit">
                  اختر نوع الوحدة
                </span>
              </fieldset>
              <div className="form-group form-span-full">
                <label htmlFor="service">
                  الخدمة المطلوبة <span aria-hidden="true">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  onInput={(e) => onInput(e.currentTarget)}
                  onChange={(e) => onInput(e.currentTarget)}
                  defaultValue=""
                >
                  <option value="">اختر الخدمة</option>
                  {services.map((s) => (
                    <option key={s.ar}>{s.ar}</option>
                  ))}
                </select>
                <span className="error" id="err-service">
                  اختر الخدمة
                </span>
              </div>
              <div className="form-group form-span-full">
                <label htmlFor="notes">ملاحظات</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="اختياري"
                  onInput={(e) => onInput(e.currentTarget)}
                />
              </div>
              <button type="submit" className="btn btn-gold btn-booking-submit form-span-full">
                <WhatsAppIcon className="btn-wa-ico" />
                ابعت الطلب على واتساب
              </button>
              <p className="form-note form-span-full">
                الطلب بيتبعت من موبايلك مباشرة؛ الصفحة مش بتحفظ أي بيانات.
              </p>
            </form>
          </div>
        </div>
        <div className="booking-aside">
          <div className="booking-steps-card">
            <h3 className="booking-steps-title">بعد ما تبعت الطلب</h3>
            <ol className="booking-steps">
              {bookingSteps.map((text, i) => (
                <li key={text}>
                  <span className="booking-step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="contact-panel" aria-label="بيانات التواصل">
            <div className="ci-hero">
              <Image
                src="/images/work-6.jpg"
                alt=""
                width={295}
                height={442}
                className="ci-hero-img"
                sizes="(min-width: 900px) 360px, 100vw"
              />
              <div className="ci-hero-overlay" aria-hidden="true" />
              <Image
                src="/images/arc-mark.png"
                alt=""
                width={120}
                height={49}
                className="ci-hero-mark"
              />
              <p className="ci-hero-title">تواصل معنا</p>
            </div>
            <div className="ci-body">
              <ul className="ci-list">
                <li>
                  <Link className="ci-row ci-phone" href={CONTACT.tel}>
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
                    <span className="sr-only">اتصال:</span>
                    <bdi dir="ltr">{CONTACT.phoneDisplay}</bdi>
                  </Link>
                </li>
                <li>
                  <Link
                    className="ci-row"
                    href={CONTACT.waBase}
                    target="_blank"
                    rel="noopener"
                  >
                    <WhatsAppIcon className="ci-ico" />
                    <span className="sr-only">واتساب:</span>
                    <span>واتساب مباشر</span>
                  </Link>
                </li>
                <li>
                  <span className="ci-row">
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
                    <span className="sr-only">العنوان:</span>
                    <span>{CONTACT.address}</span>
                  </span>
                </li>
              </ul>
              <ContactSocial />
              <p className="contact-founder">
                مع <bdi dir="ltr">{founderEn}</bdi>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ContactSocial() {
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
      <Link href={CONTACT.tel} aria-label={`اتصال ${CONTACT.phoneDisplay}`}>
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
      </Link>
    </div>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.6-3.5 3.2-5.5 7-5.5s6.4 2 7 5.5" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function RulerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8h16M4 12h3M9 12h3M15 12h3M4 16h2M8 16h2M12 16h2M16 16h2M20 16h0" />
      <rect x="3" y="6" width="18" height="12" rx="1" />
    </svg>
  );
}

function UnitAptIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M12 21v-4" />
    </svg>
  );
}

function UnitVillaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function UnitCommercialIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="8" height="13" />
      <rect x="13" y="4" width="8" height="17" />
      <path d="M7 12h0M7 16h0M17 9h0M17 13h0M17 17h0" />
    </svg>
  );
}

function UnitOfficeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M9 7h6M9 11h6M9 15h4M12 21v-3" />
    </svg>
  );
}