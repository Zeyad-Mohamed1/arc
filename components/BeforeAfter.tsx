"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { sliderPosFromClientX } from "@/lib/sliderPos";
import type { BeforeImage, GalleryItem } from "@/lib/content";

type Props = {
  before: BeforeImage;
  after: Pick<GalleryItem, "src" | "w" | "h" | "alt">;
  title: string;
  sizes?: string;
};

function HandleChevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="10"
      height="14"
      viewBox="0 0 10 14"
      aria-hidden="true"
      className="ba-slider__chev"
    >
      <path
        d={dir === "left" ? "M8 1 2 7l6 6" : "M2 1l6 6-6 6"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BeforeAfter({ before, after, title, sizes }: Props) {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: number;
    active: boolean;
    startX: number;
    startY: number;
    pending: boolean;
  } | null>(null);

  const style = { "--pos": `${pos}%` } as CSSProperties;
  const ariaLabel = `قارن قبل وبعد — ${title}`;

  const applyPos = useCallback((clientX: number) => {
    const box = boxRef.current;
    if (!box) return;
    setPos(sliderPosFromClientX(clientX, box.getBoundingClientRect()));
  }, []);

  const onBoxPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    const isTouch = e.pointerType === "touch";
    dragRef.current = {
      id: e.pointerId,
      active: !isTouch,
      startX: e.clientX,
      startY: e.clientY,
      pending: isTouch,
    };
    if (!isTouch) {
      e.preventDefault(); // stop the browser's native image drag from stealing the gesture
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* synthetic or unsupported pointer */
      }
      applyPos(e.clientX);
    }
  };

  const onBoxPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.pending) {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (Math.abs(dx) <= 6 || Math.abs(dx) <= Math.abs(dy)) return;
      drag.pending = false;
      drag.active = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* synthetic or unsupported pointer */
      }
    }
    if (!drag.active) return;
    e.preventDefault();
    applyPos(e.clientX);
  };

  const onBoxPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.id) return;
    dragRef.current = null;
    if (drag.active) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* not captured */
      }
    }
  };

  return (
    <div className="ba-slider" dir="ltr" style={style}>
      <div
        ref={boxRef}
        className="ba-slider__box"
        aria-label={ariaLabel}
        onPointerDown={onBoxPointerDown}
        onPointerMove={onBoxPointerMove}
        onPointerUp={onBoxPointerEnd}
        onPointerCancel={onBoxPointerEnd}
        onDragStart={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()} // Safari starts image drag from mousedown, not pointerdown
      >
        <div className="ba-slider__layer">
          <Image
            src={before.src}
            alt=""
            fill
            className="ba-slider__img"
            draggable={false}
            sizes={sizes ?? "100vw"}
          />
        </div>
        <div className="ba-slider__layer ba-slider__after">
          <Image
            src={after.src}
            alt={after.alt}
            fill
            className="ba-slider__img"
            draggable={false}
            sizes={sizes ?? "100vw"}
          />
        </div>
        <span className="ba-slider__label ba-slider__label--before">
          <bdi dir="rtl">
            قبل<span className="ba-slider__label-en"> · BEFORE</span>
          </bdi>
        </span>
        <span className="ba-slider__label ba-slider__label--after">
          <bdi dir="rtl">
            بعد<span className="ba-slider__label-en"> · AFTER</span>
          </bdi>
        </span>
        <span className="ba-slider__divider" aria-hidden="true" />
        <span className="ba-slider__handle" aria-hidden="true">
          <HandleChevron dir="left" />
          <HandleChevron dir="right" />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          className="ba-slider__range"
          aria-label={ariaLabel}
          aria-valuetext={`${Math.round(pos)}% بعد`}
          onChange={(e) => setPos(Number(e.target.value))}
        />
      </div>
    </div>
  );
}