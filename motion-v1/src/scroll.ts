type LenisLike = { scrollTo: (target: HTMLElement, options?: { offset?: number; duration?: number }) => void };

/** Smoothly scrolls to an element, through Lenis when it is running. */
export function smoothTo(el: HTMLElement | null | undefined) {
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Gives a text box the height of its tallest copy, so swapping copy never shifts the layout. */
export function reserveHeight(el: HTMLElement | null | undefined, texts: string[]) {
  if (!el) return;
  const original = el.textContent;
  let tallest = 0;
  texts.forEach((t) => {
    el.textContent = t;
    tallest = Math.max(tallest, el.offsetHeight);
  });
  el.textContent = original;
  el.style.minHeight = `${tallest}px`;
}
