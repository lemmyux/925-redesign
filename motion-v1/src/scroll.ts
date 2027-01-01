type LenisLike = { scrollTo: (target: HTMLElement, options?: { offset?: number; duration?: number }) => void };

/** Smoothly scrolls to an element, through Lenis when it is running. */
export function smoothTo(el: HTMLElement | null | undefined, offset = 0) {
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.2, offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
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

/**
 * Pictures below the first screen load only when they come near the viewport, so the first
 * screen paints fast. Inline background images are parked in data-bg until then.
 */
export function lazyImages(root: HTMLElement) {
  const fold = window.innerHeight * 1.2;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        if (el.dataset.bg) {
          el.style.backgroundImage = el.dataset.bg;
          delete el.dataset.bg;
        }
        io.unobserve(el);
      }),
    { rootMargin: "1200px 0px" },
  );
  root.querySelectorAll<HTMLElement>('[style*="url("]').forEach((el) => {
    const bg = el.style.backgroundImage;
    if (!bg || bg === "none" || el.getBoundingClientRect().top < fold) return;
    el.dataset.bg = bg;
    el.style.backgroundImage = "none";
    io.observe(el);
  });
  root.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
    img.decoding = "async";
    if (img.getBoundingClientRect().top > fold) img.loading = "lazy";
  });
}
