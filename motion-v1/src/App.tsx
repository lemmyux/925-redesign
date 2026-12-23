import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import LiquidCanvas from "./components/LiquidCanvas";
import { setupInteractions } from "./interactions";
import { prepPage, prepSubpage } from "./prep";

// The page is the Figma frame "V1 · Red accent · 2 buttons" (2444:202), exported as HTML
// (src/figma/landing.html). prep.ts adds the motion hooks; interactions.ts and index.css run them.
export default function App({ html, nodeId, kind }: { html: string; nodeId: string; kind: string }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prepared = pageRef.current ? (kind === "landing" ? prepPage(pageRef.current) : prepSubpage(pageRef.current, kind)) : null;
    if (prepared?.heroCanvas) {
      const root = createRoot(prepared.heroCanvas.mount);
      root.render(<LiquidCanvas src={prepared.heroCanvas.src} />);
    }
    const sections = pageRef.current?.querySelectorAll<HTMLElement>(":scope > div[data-name]");
    if (!sections) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Tall sections (the stacked case study) can never reach 12% of their own height,
          // so also count them as visible once they fill a third of the screen.
          const visible =
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.12 || entry.intersectionRect.height >= window.innerHeight * 0.3);
          entry.target.classList.toggle("is-visible", visible);
          entry.target.classList.toggle("is-out", !visible);
        });
      },
      { threshold: [0, 0.02, 0.05, 0.08, 0.12], rootMargin: "-4% 0px -4%" },
    );

    sections.forEach((section) => observer.observe(section));

    // Track scroll direction so content re-entering while scrolling up reveals faster.
    const page = pageRef.current;
    let lastScrollY = window.scrollY;
    const trackDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY === lastScrollY || !page) return;
      page.dataset.scrollDir = currentScrollY < lastScrollY ? "up" : "down";
      lastScrollY = currentScrollY;
      // Lines below the reveal line can never cross it at the very bottom of the page.
      if (currentScrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        page.lastElementChild?.querySelectorAll(".reveal-text.text-out").forEach((text) => {
          text.classList.replace("text-out", "text-in");
        });
      }
    };
    window.addEventListener("scroll", trackDirection, { passive: true });

    // Each line reveals on entry and resets on exit, so it replays in both scroll directions.
    const textObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("text-in", entry.isIntersecting);
          entry.target.classList.toggle("text-out", !entry.isIntersecting);
        });
      },
      // root: document makes rootMargin apply inside iframes (e.g. the Make preview) too.
      { root: document, threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );

    sections.forEach((section) => {
      section.querySelectorAll<HTMLElement>("p, h1, h2, h3").forEach((text, index) => {
        // Marquee captions stay visible; timeline text has its own step sequence.
        if (text.closest('.marquee, .case-deck, .marquee-track, [data-name="Timeline"], [data-name="Gradient bar"]')) return;
        text.classList.add("reveal-text");
        text.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 25}ms`);
        textObserver.observe(text);
      });
    });

    const teardownInteractions = page ? setupInteractions(page) : undefined;

    return () => {
      teardownInteractions?.();
      window.removeEventListener("scroll", trackDirection);
      observer.disconnect();
      textObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="prototype-page"
      data-node-id={nodeId}
      data-page={kind}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
