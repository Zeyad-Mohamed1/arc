"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { gallery } from "@/lib/content";
import { useLightbox } from "./LightboxProvider";

export function Lightbox() {
  const { isOpen, index, close, go, consumeLastFocus } = useLightbox();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = gallery[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const onClose = useCallback(() => {
    close();
  }, [close]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onDialogClose = () => {
      const last = consumeLastFocus();
      last?.focus();
    };
    dialog.addEventListener("close", onDialogClose);
    return () => dialog.removeEventListener("close", onDialogClose);
  }, [consumeLastFocus]);

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="معرض الصور"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (
          !e.target ||
          !(e.target as Element).closest("img, button, .lightbox-cap")
        ) {
          onClose();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
          return;
        }
        if (e.key === "ArrowRight") go(-1);
        if (e.key === "ArrowLeft") go(1);
        if (e.key === "Tab" && dialogRef.current) {
          const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          );
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="lb-close"
        aria-label="إغلاق"
        onClick={onClose}
      >
        ×
      </button>
      <button
        type="button"
        className="lb-prev"
        aria-label="السابق"
        onClick={() => go(-1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="lb-next"
        aria-label="التالي"
        onClick={() => go(1)}
      >
        ›
      </button>
      <div className="lightbox-inner">
        <Image
          src={item.src}
          alt={item.alt}
          width={item.w}
          height={item.h}
          sizes="(max-width: 1024px) 95vw, 1008px"
          className="lb-img"
        />
        <p className="lightbox-cap">
          {item.title} — تصميم 3D · {index + 1} / {gallery.length}
        </p>
      </div>
    </dialog>
  );
}