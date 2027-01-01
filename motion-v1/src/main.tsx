import ReactDOM from "react-dom/client";
import App from "./App";
import landing from "./figma/landing.html?raw";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./index.css";
import "./responsive.css";
import "./fluid.css";
import "./blog.css";
import "./notFound.css";
import { articlePage } from "./blog";

// Inertia smooth scrolling on every page (off for people who ask for reduced motion).
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

// One build serves every page: /v1/ is the landing page, /v1/<route>/ loads the matching
// Figma export from src/figma/pages (e.g. /v1/services/branding/ -> services-branding.html).
const pages = import.meta.glob<string>("./figma/pages/*.html", { query: "?raw", import: "default" });
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const route = location.pathname.replace(base, "").replace(/^\/+|\/+$/g, "").replace(/\/index\.html$/, "");
const slug = route.replace(/\//g, "-");
const page = pages[`./figma/pages/${slug}.html`];
// Every other blog article shares the page designed for the first one.
const load =
  page ??
  (route.startsWith("blog/")
    ? () => articlePage(route.slice(5), pages["./figma/pages/blog-ai-product-design-from-4000.html"])
    : undefined);

const root = ReactDOM.createRoot(document.getElementById("root")!);
if (!route || !load) {
  root.render(<App html={landing} nodeId="2444:202" kind="landing" />);
} else {
  load().then((raw) => {
    if (raw === null) return location.replace(`${base}/blog/`);
    const nodeId = (raw.match(/^<!-- (\S+)/) || [])[1] ?? "";
    // Depth-1 frames are exported as <section>; the motion layer keys on `> div[data-name]`.
    const html = raw.replace(/^<!--.*?-->\n?/, "").replace(/<section /g, "<div ").replace(/<\/section>/g, "</div>");
    document.documentElement.dataset.page = slug;
    root.render(<App html={html} nodeId={nodeId} kind={slug} />);
  });
}
