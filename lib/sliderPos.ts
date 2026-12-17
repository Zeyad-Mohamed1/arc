/** Slider position 0–100 from pointer X and the LTR box rect. */
export function sliderPosFromClientX(clientX: number, rect: DOMRect): number {
  if (rect.width <= 0) return 50;
  const pct = ((clientX - rect.left) / rect.width) * 100;
  return Math.max(0, Math.min(100, pct));
}

if (process.argv[1]?.endsWith("sliderPos.ts")) {
  const assert = (cond: boolean, msg: string) => {
    if (!cond) throw new Error(msg);
  };
  const rect = { left: 100, width: 200, top: 0, height: 50 } as DOMRect;
  assert(sliderPosFromClientX(100, rect) === 0, "left edge");
  assert(sliderPosFromClientX(300, rect) === 100, "right edge");
  assert(sliderPosFromClientX(200, rect) === 50, "center");
  assert(sliderPosFromClientX(50, rect) === 0, "clamp low");
  assert(sliderPosFromClientX(400, rect) === 100, "clamp high");
}