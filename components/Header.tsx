"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const navLinks = [
  { href: "#showcase", label: "جولة 3D" },
  { href: "#works", label: "أعمالنا" },
  { href: "#services", label: "الخدمات" },
  { href: "#process", label: "طريقة الشغل" },
  { href: "#regions", label: "المناطق" },
  { href: "#faq", label: "أسئلة" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navId = useId();

  const closeMobileNav = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        closeMobileNav();
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMobileNav]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!open) return;
      const target = e.target as Node;
      if (navRef.current?.contains(target) || menuBtnRef.current?.contains(target)) {
        return;
      }
      closeMobileNav();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open, closeMobileNav]);

  return (
    <header className="site-header" role="banner">
      <div className="header-inner">
        <Link href="#" aria-label="ARC الرئيسية">
          <Image
            src="/images/arc-mark.png"
            alt="ARC"
            className="header-logo"
            width={98}
            height={40}
            loading="eager"
          />
        </Link>
        <nav className="nav-desktop" aria-label="التنقل الرئيسي">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="#booking" className="btn btn-gold">
            احجز معاينة
          </Link>
        </nav>
        <button
          ref={menuBtnRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={navId}
          id="menu-btn"
          onClick={() => setOpen((v) => !v)}
        >
          القائمة
        </button>
      </div>
      <nav
        ref={navRef}
        className={`nav-mobile${open ? " open" : ""}`}
        id={navId}
        aria-label="قائمة الجوال"
      >
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} onClick={closeMobileNav}>
            {l.label}
          </Link>
        ))}
        <Link href="#booking" className="btn btn-gold" onClick={closeMobileNav}>
          احجز معاينة
        </Link>
      </nav>
    </header>
  );
}