import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { BLOG_CSS, isCanvas, results, setBlog, toResults, useBlog, whole } from "./BlogParts.tsx"

const CSS = `
.bl-pages nav { display: flex; justify-content: center; gap: 8px; }
.bl-pages :is(button, .gap) { display: grid; place-items: center; box-sizing: border-box; width: 50px; height: 50px; padding: 0; border-radius: 999px; font-family: "Doto", monospace; font-weight: 600; }
.bl-pages button { border: 1px solid #39393b; transition: border-color .2s ease, opacity .2s ease; }
.bl-pages button[aria-current] { border-color: #e11438; background: #e11438; }
.bl-pages button:disabled { opacity: .35; cursor: default; }
.bl-pages svg { width: 18px; height: 18px; }
@media (hover: hover) { .bl-pages button:not([aria-current], :disabled):hover { border-color: #fcfcfc; } }
@container (max-width: 480px) {
  .bl-pages nav { gap: 4px; }
  .bl-pages :is(button, .gap) { width: 44px; height: 44px; }
  .bl-pages .gap { width: 20px; }
  .bl-pages nav.long .near { display: none; }
}
`
const arrow = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>

/**
 * Page numbers of the blog list.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function BlogPages({ label = "Pages", style }: { label?: string; style?: CSSProperties }) {
    const state = useBlog(whole)
    const { pages, page } = isCanvas() ? { pages: 41, page: 1 } : results(state)
    if (pages < 2) return <div style={{ ...style, height: 0 }} />
    const go = (n: number) => {
        setBlog({ page: n })
        toResults()
    }
    const near = page <= 3 ? [1, 2, 3] : page >= pages - 2 ? [pages - 2, pages - 1, pages] : [page - 1, page, page + 1]
    const list = [...new Set([1, ...near, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
    const items = list.flatMap((n, i) => (i && n - list[i - 1] > 1 ? [0, n] : [n]))
    return (
        <div className="bl-925 bl-pages" style={style}>
            <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />
            <nav aria-label={label} className={items.length > 5 ? "long" : ""}>
                <button type="button" aria-label="Previous page" disabled={page < 2} onClick={() => go(page - 1)}>{arrow("m15 18-6-6 6-6")}</button>
                {items.map((n, i) => n ? <button key={n} type="button" aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} className={n !== page && n !== 1 && n !== pages ? "near" : undefined} onClick={() => go(n)}>{n}</button> : <span key={`gap${i}`} className="gap" aria-hidden="true">…</span>)}
                <button type="button" aria-label="Next page" disabled={page >= pages} onClick={() => go(page + 1)}>{arrow("m9 18 6-6-6-6")}</button>
            </nav>
        </div>
    )
}

addPropertyControls(BlogPages, { label: { type: ControlType.String, title: "Label", defaultValue: "Pages" } })
