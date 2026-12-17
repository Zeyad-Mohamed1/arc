"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { gallery } from "@/lib/content";
import { useLightbox } from "./LightboxProvider";

const COUNT = gallery.length;
const STEP = 360 / COUNT;
const wrapIndex = (n: number) => (n % COUNT + COUNT) % COUNT;
const number = (n: number) => String(n).padStart(2, "0");
const INITIAL = 2;
const initialIndex = wrapIndex(INITIAL);
const initialAria = `عرض ${gallery[initialIndex].title}`;
const initialRingTransform = `translateZ(calc(-1 * var(--radius))) rotateY(${INITIAL * STEP}deg)`;

export function Showcase3D() {
  const { open: openLb, isOpen: lbOpen } = useLightbox();
  const lbOpenRef = useRef(lbOpen);
  const mountedRef = useRef(false);
  const tourRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const positionRef = useRef(INITIAL);
  const targetRef = useRef(INITIAL);
  const frontRef = useRef(initialIndex);
  const pressedIndexRef = useRef(-1);
  const frameRef = useRef<number | undefined>(undefined);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const visibleRef = useRef(false);
  const hoveredRef = useRef(false);
  const dragRef = useRef<{
    id: number;
    x: number;
    origin: number;
    time: number;
    width: number;
    velocity: number;
  } | null>(null);
  const movedRef = useRef(false);
  const automaticRef = useRef(false);

  const [currentLabel, setCurrentLabel] = useState(number(initialIndex + 1));
  const [frontIndex, setFrontIndex] = useState(initialIndex);
  const rotateRef = useRef<
    (to: number, duration?: number, auto?: boolean) => void
  >(() => {});

  useEffect(() => {
    lbOpenRef.current = lbOpen;
  }, [lbOpen]);

  const render = useCallback((announce: boolean) => {
    const ring = ringRef.current;
    const stage = stageRef.current;
    const live = liveRef.current;
    if (!ring || !stage) return;

    const position = positionRef.current;
    ring.style.transform = `translateZ(calc(-1 * var(--radius))) rotateY(${position * STEP}deg)`;
    const index = wrapIndex(Math.round(position));
    if (frontRef.current !== index || announce) {
      frontRef.current = index;
      setFrontIndex(index);
      setCurrentLabel(number(index + 1));
      if (announce && !automaticRef.current && live) {
        live.textContent = gallery[index].title;
      }
      stage.setAttribute("aria-label", `عرض ${gallery[index].title}`);
    }
  }, []);

  const schedule = useCallback(() => {
    if (!mountedRef.current) return;
    if (timerRef.current !== undefined) {
      clearTimeout(timerRef.current);
    }
    const tour = tourRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !visibleRef.current ||
      motion.matches ||
      hoveredRef.current ||
      dragRef.current ||
      lbOpenRef.current ||
      (tour?.matches(":focus-within") ?? false)
    ) {
      if (automaticRef.current) {
        if (frameRef.current !== undefined) {
          cancelAnimationFrame(frameRef.current);
        }
        automaticRef.current = false;
        targetRef.current = Math.round(positionRef.current);
        if (motion.matches) {
          positionRef.current = targetRef.current;
          render(false);
        }
      }
      return;
    }
    timerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      rotateRef.current(targetRef.current + 1, 1600, true);
    }, 4800);
  }, [render]);

  const rotate = useCallback(
    (to: number, duration = 520, auto = false) => {
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
      if (timerRef.current !== undefined) {
        clearTimeout(timerRef.current);
      }
      automaticRef.current = auto;
      const from = positionRef.current;
      const start = performance.now();
      targetRef.current = to;
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

      const tick = (now: number) => {
        if (!mountedRef.current) return;
        const t = motion.matches
          ? 1
          : Math.max(0, Math.min(1, (now - start) / duration));
        positionRef.current = from + (to - from) * (1 - (1 - t) ** 3);
        render(false);
        if (t < 1) {
          frameRef.current = requestAnimationFrame(tick);
        } else {
          automaticRef.current = false;
          schedule();
        }
      };
      tick(start);
    },
    [render, schedule],
  );

  useEffect(() => {
    rotateRef.current = rotate;
  }, [rotate]);

  const userRotate = useCallback(
    (to: number) => {
      rotate(to, 520, false);
      queueMicrotask(() => {
        if (mountedRef.current) render(true);
      });
    },
    [rotate, render],
  );

  useEffect(() => {
    mountedRef.current = true;
    render(false);
    const tour = tourRef.current;
    if (!tour) {
      return () => {
        mountedRef.current = false;
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.2 },
    );
    io.observe(tour);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => schedule();
    motion.addEventListener("change", onMotion);

    const onEnter = () => {
      hoveredRef.current = true;
      schedule();
    };
    const onLeave = () => {
      hoveredRef.current = false;
      schedule();
    };
    const onFocusIn = () => schedule();
    const onFocusOut = () =>
      queueMicrotask(() => {
        if (mountedRef.current) schedule();
      });

    tour.addEventListener("pointerenter", onEnter);
    tour.addEventListener("pointerleave", onLeave);
    tour.addEventListener("focusin", onFocusIn);
    tour.addEventListener("focusout", onFocusOut);

    return () => {
      mountedRef.current = false;
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      tour.removeEventListener("pointerenter", onEnter);
      tour.removeEventListener("pointerleave", onLeave);
      tour.removeEventListener("focusin", onFocusIn);
      tour.removeEventListener("focusout", onFocusOut);
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
      if (timerRef.current !== undefined) {
        clearTimeout(timerRef.current);
      }
    };
  }, [render, schedule]);

  useEffect(() => {
    schedule();
  }, [lbOpen, schedule]);

  return (
    <section id="showcase" className="section" aria-labelledby="tour-title">
      <p className="section-eyebrow">VIRTUAL TOUR</p>
      <h2 id="tour-title" className="section-title">
        جولة <bdi>3D</bdi> في أعمالنا
      </h2>
      <div
        ref={tourRef}
        className="tour"
        role="region"
        aria-roledescription="carousel"
        aria-labelledby="tour-title"
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          userRotate(
            targetRef.current + (e.key === "ArrowLeft" ? 1 : -1),
          );
        }}
      >
        <button
          ref={stageRef}
          className="tour-stage"
          type="button"
          aria-haspopup="dialog"
          aria-label={initialAria}
          onPointerDown={(e) => {
            const stage = stageRef.current;
            if (!e.isPrimary || e.button !== 0 || !stage) return;
            const card = (e.target as Element).closest(".tour-card");
            const cards = ringRef.current?.querySelectorAll(".tour-card");
            pressedIndexRef.current =
              card && cards ? Array.from(cards).indexOf(card) : -1;
            if (frameRef.current !== undefined) {
              cancelAnimationFrame(frameRef.current);
            }
            if (timerRef.current !== undefined) {
              clearTimeout(timerRef.current);
            }
            movedRef.current = false;
            const perspective = parseFloat(getComputedStyle(stage).perspective);
            dragRef.current = {
              id: e.pointerId,
              x: e.clientX,
              origin: positionRef.current,
              time: e.timeStamp,
              width: perspective / 5.8,
              velocity: 0,
            };
            (e.target as Element).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.id) return;
            const dx = e.clientX - drag.x;
            if (!movedRef.current && Math.abs(dx) < 5) return;
            movedRef.current = true;
            const before = positionRef.current;
            positionRef.current = drag.origin + dx / drag.width;
            drag.velocity =
              (positionRef.current - before) /
              Math.max(8, e.timeStamp - drag.time);
            drag.time = e.timeStamp;
            render(false);
          }}
          onPointerUp={(e) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.id) return;
            const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
            const coast =
              motion.matches ||
              e.type === "pointercancel" ||
              e.timeStamp - drag.time > 90
                ? 0
                : Math.max(-1.2, Math.min(1.2, drag.velocity * 120));
            const wasDrag = movedRef.current;
            dragRef.current = null;
            rotate(Math.round(positionRef.current + coast), 520, false);
            if (wasDrag) {
              queueMicrotask(() => {
                if (mountedRef.current) render(true);
              });
            }
          }}
          onPointerCancel={(e) => {
            const drag = dragRef.current;
            if (!drag || e.pointerId !== drag.id) return;
            dragRef.current = null;
            rotate(Math.round(positionRef.current), 520, false);
          }}
          onClick={(e) => {
            if (e.detail && movedRef.current) return;
            const i = e.detail ? pressedIndexRef.current : frontRef.current;
            const front = frontRef.current;
            if (i < 0) return;
            if (i === front) {
              openLb(front, stageRef.current);
            } else {
              const distance = wrapIndex(i - front);
              userRotate(
                Math.round(positionRef.current) +
                  (distance > COUNT / 2 ? distance - COUNT : distance),
              );
            }
          }}
        >
          <span
            ref={ringRef}
            className="tour-ring"
            aria-hidden="true"
            style={{ transform: initialRingTransform }}
          >
            {gallery.map((item, i) => (
              <span
                key={item.src}
                className={[
                  "tour-card",
                  i === frontIndex ? "front" : "",
                  wrapIndex(i - frontIndex) === 1 ||
                  wrapIndex(frontIndex - i) === 1
                    ? "near"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={
                  {
                    ["--angle" as string]: `${-i * STEP}deg`,
                  } as CSSProperties
                }
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  sizes="(max-width: 639px) 36vw, 310px"
                  draggable={false}
                />
                <span className="gallery-cap">
                  {item.title}
                  <br />
                  <span className="badge-3d">تصميم 3D</span>
                </span>
              </span>
            ))}
          </span>
        </button>
        <div className="tour-nav">
          <button
            type="button"
            aria-label="التصميم السابق"
            onClick={() => userRotate(targetRef.current - 1)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m7 4 6 6-6 6" />
            </svg>
          </button>
          <span className="tour-count" dir="ltr" aria-hidden="true">
            <span>{currentLabel}</span>
            <span>{number(COUNT)}</span>
          </span>
          <button
            type="button"
            aria-label="التصميم التالي"
            onClick={() => userRotate(targetRef.current + 1)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m13 4-6 6 6 6" />
            </svg>
          </button>
        </div>
        <span ref={liveRef} className="tour-live" aria-live="polite" aria-atomic="true" />
      </div>
    </section>
  );
}