import ReactDOM from "react-dom/client";
import App from "./App";
import landing from "./figma/landing.html?raw";
import "./index.css";

// One build serves every page: /v1/ is the landing page, /v1/<route>/ loads the matching
// Figma export from src/figma/pages (e.g. /v1/services/branding/ -> services-branding.html).
const pages = import.meta.glob<string>("./figma/pages/*.html", { query: "?raw", import: "default" });
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const route = location.pathname.replace(base, "").replace(/^\/+|\/+$/g, "").replace(/\/index\.html$/, "");
const slug = route.replace(/\//g, "-");
const load = pages[`./figma/pages/${slug}.html`];

const root = ReactDOM.createRoot(document.getElementById("root")!);
if (!route || !load) {
  root.render(<App html={landing} nodeId="2444:202" kind="landing" />);
} else {
  load().then((raw) => {
    const nodeId = (raw.match(/^<!-- (\S+)/) || [])[1] ?? "";
    // Depth-1 frames are exported as <section>; the motion layer keys on `> div[data-name]`.
    const html = raw.replace(/^<!--.*?-->\n?/, "").replace(/<section /g, "<div ").replace(/<\/section>/g, "</div>");
    document.documentElement.dataset.page = slug;
    root.render(<App html={html} nodeId={nodeId} kind={slug} />);
  });
}
