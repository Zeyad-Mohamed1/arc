"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gallery } from "@/lib/content";

type LightboxContextValue = {
  isOpen: boolean;
  index: number;
  open: (index: number, opener?: HTMLElement | null) => void;
  close: () => void;
  go: (dir: -1 | 1) => void;
  consumeLastFocus: () => HTMLElement | null;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const open = useCallback((i: number, opener?: HTMLElement | null) => {
    lastFocusRef.current =
      opener ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setIndex(i);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const go = useCallback((dir: -1 | 1) => {
    setIndex((prev) => (prev + dir + gallery.length) % gallery.length);
  }, []);

  const consumeLastFocus = useCallback(() => {
    const el = lastFocusRef.current;
    lastFocusRef.current = null;
    return el;
  }, []);

  const value = useMemo(
    () => ({ isOpen, index, open, close, go, consumeLastFocus }),
    [isOpen, index, open, close, go, consumeLastFocus],
  );

  return (
    <LightboxContext.Provider value={value}>{children}</LightboxContext.Provider>
  );
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within LightboxProvider");
  return ctx;
}