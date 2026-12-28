import { useEffect, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { clearFacts, setFacts } from "./ArticleParts.tsx"
import { isCanvas } from "./BlogParts.tsx"

/** The article is Framer's own text layer, filled by the CMS. These rules give its special parts the design's look. */
const T = ":is(#article-text, [data-art-root])"
const CSS = `
/* Framer lays the parts out in a flex column, so margins add up instead of collapsing. */
${T} { overflow-wrap: break-word; }
${T} > :is(h1, h5, h6).framer-text { color: #fcfcfc; }
${T} > .framer-text { margin: 0 0 24px; }
${T} > .framer-text:last-child { margin-bottom: 0; }
${T} > h2.framer-text { margin: 40px 0 24px; scroll-margin-top: 120px; text-wrap: balance; }
${T} > :is(h3, h4, h5).framer-text { margin: 16px 0 16px; scroll-margin-top: 120px; }
${T} > h2.framer-text + h3.framer-text, ${T} > :first-child.framer-text { margin-top: 0; }
${T} strong.framer-text { font-weight: 500; color: #fcfcfc; }
${T} a.framer-text { font-size: inherit; line-height: inherit; text-decoration-line: underline; text-decoration-color: #e11438; text-decoration-thickness: 1px; text-underline-offset: 4px; }
${T} a.framer-text:focus-visible { outline: 2px solid #fcfcfc; outline-offset: 2px; }
${T} :is(ul, ol).framer-text { display: flex; flex-direction: column; gap: 16px; padding: 0; list-style: none; counter-reset: step; }
${T} li.framer-text { display: block; position: relative; padding-left: 22px; list-style: none; }
${T} li.framer-text::marker { content: ""; }
${T} li.framer-text::before { content: "" !important; position: absolute; left: 0; top: 10px; width: 6px; height: 6px; padding: 0; margin: 0; background: #e11438; }
${T} li.framer-text > :is(ul, ol).framer-text { margin-top: 16px; }
${T} li.framer-text > p.framer-text { margin: 0; }
${T} li.framer-text > p.framer-text + p.framer-text { margin-top: 12px; }
${T} ol.framer-text { gap: 24px; }
${T} ol.framer-text > li.framer-text { min-height: 40px; padding-left: 64px; counter-increment: step; }
${T} ol.framer-text > li.framer-text::before { content: counter(step) !important; top: 0; width: auto; height: auto; background: none; font: 600 40px/1 "Doto", monospace; letter-spacing: -.04em; color: #e11438; }
${T} img.framer-text { width: 100%; height: auto; margin: 8px 0 32px; }
${T} > blockquote.framer-text { padding: 4px 0 4px 24px; border-left: 2px solid #e11438; }
${T} > blockquote.framer-text > p.framer-text { margin: 0; }
${T} > pre { max-width: 100%; box-sizing: border-box; padding: 24px; border-radius: 14px; background: rgba(252, 252, 252, .06); white-space: pre-wrap; }
${T} > figure.framer-table-wrapper { max-width: 100%; margin: 8px 0 32px; border: 1px solid rgba(252, 252, 252, .1); border-radius: 14px; overflow-x: auto; overflow-y: hidden; overscroll-behavior: auto !important; }
${T} table.framer-text { width: 100%; margin: 0; border: 0; border-radius: 0; border-collapse: collapse; }
${T} table.framer-text tr.framer-text + tr.framer-text { border-top: 1px solid rgba(252, 252, 252, .1); }
${T} table.framer-text tr:first-child > .framer-text { background: rgba(252, 252, 252, .08); }
${T} table.framer-text :is(td, th).framer-text { min-width: 136px; box-sizing: border-box; overflow-wrap: normal; word-break: normal; padding: 16px 16px 16px 20px; border: 0; vertical-align: top; text-align: left; font-size: 14px; }
${T} table.framer-text :is(td, th) p.framer-text { margin: 0; --framer-font-size: 14px; font-size: 14px; line-height: 1.5; letter-spacing: 0; text-align: left; overflow-wrap: normal; word-break: normal; }
${T} table.framer-text td:first-child p.framer-text { font-size: 16px; line-height: 1.6; letter-spacing: -.01em; font-weight: 500; color: #fcfcfc; }
${T} table.framer-text tr:first-child p.framer-text, ${T} table.framer-text th p.framer-text { font-size: 12px; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; font-weight: 500; color: #ababab; }
${T} table.framer-text tr:first-child p.framer-text strong { color: inherit; }
@media (min-width: 1200px) { ${T}:not([data-row]) > figure.framer-table-wrapper[data-wide] { width: 860px; max-width: none; margin-left: -110px; margin-right: -110px; } }
${T} > [data-art="lead"].framer-text { font-size: 20px; line-height: 1.5; color: #fcfcfc; margin-bottom: 32px; }
${T} > [data-art="meta"].framer-text { font-size: 14px; line-height: 1.5; letter-spacing: 0; color: #ababab; margin-bottom: 12px; }
${T} > [data-art="tldr"].framer-text { margin: 0; padding: 32px 32px 24px; border: 1px solid rgba(252, 252, 252, .1); border-bottom: 0; border-radius: 14px 14px 0 0; background: rgba(252, 252, 252, .06); font-size: 24px; line-height: 1.2; font-weight: 500; color: #e11438; }
${T} > [data-art="tldr"].framer-text * { font-size: inherit; font-weight: inherit; color: inherit; }
${T} > [data-art="points"].framer-text { gap: 24px; margin: 0 0 32px; padding: 0 32px 32px; border: 1px solid rgba(252, 252, 252, .1); border-top: 0; border-radius: 0 0 14px 14px; background: rgba(252, 252, 252, .06); }
${T} > [data-art="contents"].framer-text, ${T} > [data-art="contents"] ul.framer-text { gap: 8px; margin-top: 0; }
${T} > [data-art="contents"].framer-text li.framer-text > ul.framer-text { margin-top: 0; padding-top: 8px; }
${T} > [data-art="quick"].framer-text { margin: 0 0 32px; padding: 4px 0 4px 24px; border-left: 2px solid #e11438; }
${T} > blockquote[data-art="pull"].framer-text { margin: 40px 0 64px; padding: 0; border: 0; text-align: center; }
${T} > blockquote[data-art="pull"].framer-text, ${T} > blockquote[data-art="pull"].framer-text * { font-family: "Instrument Serif", serif; font-weight: 400; font-style: normal; font-size: 48px; line-height: 1.1; letter-spacing: -.03em; text-align: center; color: #fcfcfc; }
@media (min-width: 1200px) { ${T}:not([data-row]) > blockquote[data-art="pull"].framer-text { margin-left: -110px; margin-right: -110px; } }
${T} > [data-art="q"].framer-text { position: relative; margin: 0; padding: 20px 44px 20px 0; border-top: 1px solid #39393b; font-size: 16px; line-height: 1.6; cursor: pointer; }
${T} > [data-art="q"].framer-text::before, ${T} > [data-art="q"].framer-text::after { content: ""; position: absolute; right: 4px; top: 32px; width: 12px; height: 2px; background: #fcfcfc; transition: rotate .3s ease, background .3s ease; }
${T} > [data-art="q"].framer-text::after { rotate: 90deg; }
${T} > [data-art="q"][aria-expanded="true"].framer-text::before { background: #e11438; }
${T} > [data-art="q"][aria-expanded="true"].framer-text::after { background: #e11438; rotate: 0deg; }
${T} > [data-art="q"].framer-text:focus-visible { outline: 2px solid #fcfcfc; outline-offset: 2px; }
${T} > [data-art="a"].framer-text { margin: -8px 0 20px; }
${T} > [data-art="a"][data-shut].framer-text { display: none; }
${T} > [data-art="a"][data-end].framer-text, ${T} > [data-art="q"][data-end][aria-expanded="false"].framer-text { box-shadow: 0 1px 0 0 #39393b; }
@media (max-width: 809px) {
  ${T} > h2.framer-text { margin-top: 24px; }
  ${T} > blockquote[data-art="pull"].framer-text { margin: 24px 0 48px; }
  ${T} > blockquote[data-art="pull"].framer-text, ${T} > blockquote[data-art="pull"].framer-text * { font-size: 32px; }
  ${T} > [data-art="lead"].framer-text { font-size: 18px; }
  ${T} > [data-art="tldr"].framer-text { padding: 24px 24px 20px; }
  ${T} > [data-art="points"].framer-text { padding: 0 24px 24px; }
  ${T} ol.framer-text > li.framer-text { padding-left: 48px; }
}
.ar-rail { height: 100%; color: #ababab; font: 400 14px/1.5 "Instrument Sans", sans-serif; }
.ar-rail > div { position: sticky; top: 120px; display: flex; flex-direction: column; align-items: center; gap: 12px; transition: opacity .25s ease, visibility .25s; }
.ar-rail[data-behind] > div { opacity: 0; visibility: hidden; }
.ar-rail p { margin: 0; }
.ar-rail :is(a, button) { display: grid; place-items: center; box-sizing: border-box; width: 42px; height: 42px; margin: 0; padding: 0; border: 1px solid rgba(252, 252, 252, .1); border-radius: 999px; background: none; cursor: pointer; transition: background .2s ease; }
.ar-rail svg { width: 16px; height: 16px; }
.ar-rail :is(a, button):focus-visible { outline: 2px solid #fcfcfc; outline-offset: 3px; }
@media (hover: hover) { .ar-rail :is(a, button):hover { background: #e11438; } }
.ar-rail[data-row] > div { position: static; flex-direction: row; }
`

const words = (el: Element) => (el.textContent || "").replace(/\s+/g, " ").trim()
const slugOf = (text: string) => text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const FAQ = /\bFAQs?\b|frequently asked|most common questions/i
const META = /^(reviewed by|(last )?updated|published|by [A-Z])|\bpublished \d|\bmin read\b/i
const MARKS = ["data-art", "data-shut", "data-end", "data-wide", "role", "tabindex", "aria-expanded", "aria-label"]

function toggle(question: Element, open: boolean) {
    question.setAttribute("aria-expanded", String(open))
    for (let el = question.nextElementSibling; el?.getAttribute("data-art") === "a"; el = el.nextElementSibling) el.toggleAttribute("data-shut", !open)
}

/** Framer asks its smooth scrolling to skip tables, which would stop the page from scrolling while the mouse is over one. */
const freeScroll = (root: HTMLElement) => root.querySelectorAll("[data-lenis-prevent]").forEach((el) => {
    el.removeAttribute("data-lenis-prevent")
    el.setAttribute("data-lenis-prevent-touch", "")
})

/** Marks the parts the design treats differently. Only attributes change, the CMS text stays as it is. */
function dress(root: HTMLElement) {
    root.setAttribute("data-art-root", "")
    const parts = [...root.children] as HTMLElement[]
    parts.forEach((el) => el.hasAttribute("data-art") && MARKS.forEach((name) => el.removeAttribute(name)))
    let lead = 0
    let started = false
    let quoted = false
    let faq = false
    let last: HTMLElement | null = null
    let question: HTMLElement | null = null
    const used = new Set<string>()
    const endFaq = () => {
        last?.setAttribute("data-end", "")
        question?.setAttribute("data-end", "")
        faq = false
        last = question = null
    }
    parts.forEach((el, i) => {
        const text = words(el)
        const next = parts[i + 1]
        const mark = (kind: string) => el.setAttribute("data-art", kind)
        if (/^H[1-6]$/.test(el.tagName)) {
            const id = slugOf(text)
            if (id && !used.has(id) && (!el.id || el.dataset.artId !== undefined)) {
                el.id = id
                el.dataset.artId = ""
                used.add(id)
            }
        }
        if (el.tagName === "H2") {
            endFaq()
            started = true
            if (/^(table of )?contents$/i.test(text) && next && /^(UL|OL)$/.test(next.tagName)) next.setAttribute("data-art", "contents")
            faq = FAQ.test(text) && next?.tagName === "H3"
        } else if (faq && el.tagName === "H3") {
            mark("q")
            el.setAttribute("role", "button")
            el.setAttribute("tabindex", "0")
            last = question = el
        } else if (faq && last && /^(P|UL|OL)$/.test(el.tagName)) {
            mark("a")
            last = el
        } else {
            if (faq) endFaq()
            if (el.tagName === "P" && /^TL;?DR:?$/i.test(text) && next?.tagName === "UL") {
                mark("tldr")
                next.setAttribute("data-art", "points")
                started = true
            } else if (el.tagName === "P" && /^quick answer:/i.test(text)) mark("quick")
            else if (el.tagName === "P" && !started && text.length < 220 && META.test(text)) mark("meta")
            else if (el.tagName === "P" && !started && text && lead < 2) {
                mark("lead")
                lead++
            } else if (el.tagName === "BLOCKQUOTE" && !quoted && text.length <= 180 && !/^(\w+ )?(rule|tip|note|takeaway)\b/i.test(text)) {
                mark("pull")
                quoted = true
            } else if (el.tagName === "FIGURE" && el.querySelector("table")) {
                mark("table")
                el.setAttribute("role", "region")
                el.setAttribute("aria-label", "Comparison table")
                el.setAttribute("tabindex", "0")
                el.toggleAttribute("data-wide", (el.querySelector("tr")?.children.length || 0) > 2)
            }
        }
    })
    endFaq()
    freeScroll(root)
    root.querySelectorAll('[data-art="q"]').forEach((el, i) => toggle(el, i === 0))
    const all = words(root)
    const signed = parts.some((el) => el.getAttribute("data-art") === "meta" && /Mohammad Yusuf/.test(words(el)))
    const [, date = "", month = "", year = ""] = all.match(/last updated:? (?:on )?(\d{1,2}) ([A-Z][a-z]{2})[a-z]* (\d{4})/i) || []
    const said = all.slice(0, 1500).match(/(\d+) min(?:ute)?s? read/i)
    setFacts({ author: signed ? "Mohammad Yusuf" : "", minutes: Number(said?.[1]) || Math.max(1, Math.round(all.split(" ").length / 220)), updated: date && `${Number(date)} ${month} ${year}` })
}

const findText = (from: HTMLElement | null) => {
    for (let el = from?.parentElement; el && el !== document.body; el = el.parentElement) {
        const found = el.querySelector<HTMLElement>("#article-text, [data-framer-component-type='RichTextContainer']")
        if (found) return found.matches("[data-framer-component-type='RichTextContainer']") ? found : found.querySelector<HTMLElement>("[data-framer-component-type='RichTextContainer']") || found
    }
    return null
}

interface Props { title?: string; label?: string; row?: boolean; style?: CSSProperties }

/**
 * Share buttons beside an article, and the styling of the CMS text next to it (summary box, quotes, tables, FAQ).
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 42
 * @framerIntrinsicHeight 184
 */
export default function ArticleText({ title = "", label = "Share", row = false, style }: Props) {
    const ref = useRef<HTMLDivElement>(null)
    const [note, setNote] = useState("")
    useEffect(() => {
        const root = findText(ref.current)
        if (!root) return
        root.toggleAttribute("data-row", row)
        dress(root)
        const watcher = new MutationObserver(() => dress(root))
        watcher.observe(root, { childList: true })
        if (isCanvas()) return () => watcher.disconnect()

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const flip = (e: Event) => {
            const question = (e.target as HTMLElement).closest?.('[data-art="q"]')
            if (!question || (e.target as HTMLElement).closest("a")) return
            toggle(question, question.getAttribute("aria-expanded") !== "true")
            return true
        }
        const press = (e: KeyboardEvent) => {
            if ((e.key === "Enter" || e.key === " ") && flip(e)) e.preventDefault()
        }
        // Links of the article's own contents list go to the heading with the same words.
        const target = (hash: string) => (hash ? root.querySelector<HTMLElement>(`[id="${CSS_ESCAPE(slugOf(decodeURIComponent(hash.replace(/^#/, ""))))}"]`) : null)
        const jump = (e: MouseEvent) => {
            if (flip(e)) return
            const link = (e.target as HTMLElement).closest?.("a")
            const hash = link?.getAttribute("href")?.match(/#.+$/)?.[0]
            if (!link || !hash) return
            const named = root.querySelector<HTMLElement>(`[id="${CSS_ESCAPE(slugOf(words(link)))}"]`)
            const page = link.pathname.replace(/\/$/, "").split("/").pop()
            const here = link.getAttribute("href")!.startsWith("#") || (page && location.pathname.includes(page))
            const heading = here ? target(hash) || named : named
            if (!heading) return
            e.preventDefault()
            e.stopPropagation()
            heading.scrollIntoView({ behavior: still ? "auto" : "smooth" })
        }
        root.addEventListener("click", jump, true)
        root.addEventListener("keydown", press)
        target(location.hash)?.scrollIntoView()

        // The buttons step aside while something wider than the text passes behind them.
        const step = () => {
            const rail = ref.current?.firstElementChild?.nextElementSibling
            if (!rail || row) return
            const r = rail.getBoundingClientRect()
            const behind = [...root.querySelectorAll("[data-wide], [data-art='pull']")].some((el) => {
                const b = el.getBoundingClientRect()
                return b.left < r.right && b.top < r.bottom + 24 && b.bottom > r.top - 24
            })
            ref.current?.toggleAttribute("data-behind", behind)
        }
        window.addEventListener("scroll", step, { passive: true })
        return () => {
            watcher.disconnect()
            root.removeEventListener("click", jump, true)
            root.removeEventListener("keydown", press)
            window.removeEventListener("scroll", step)
            clearFacts()
        }
    }, [title, row])

    const share = (kind: "li" | "x") => {
        const url = encodeURIComponent(location.origin + location.pathname)
        window.open(kind === "li" ? `https://www.linkedin.com/sharing/share-offsite/?url=${url}` : `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${url}`, "_blank", "noopener")
    }
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(location.origin + location.pathname)
            setNote("Copied")
        } catch {
            setNote("Failed")
        }
        setTimeout(() => setNote(""), 1800)
    }
    const icon = { viewBox: "0 0 24 24", fill: "none", stroke: "#fcfcfc", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const
    return (
        <div ref={ref} className="ar-rail" data-row={row ? "" : undefined} style={style}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div>
                <p aria-live="polite">{note || label}</p>
                <button type="button" aria-label="Share on LinkedIn" onClick={() => share("li")}><svg {...icon}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg></button>
                <button type="button" aria-label="Share on X" onClick={() => share("x")}><svg {...icon}><path d="M4 4l16 16M20 4 4 20" /></svg></button>
                <button type="button" aria-label="Copy link" onClick={copy}><svg {...icon}><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg></button>
            </div>
        </div>
    )
}
const CSS_ESCAPE = (id: string) => id.replace(/["\\]/g, "")

addPropertyControls(ArticleText, {
    title: { type: ControlType.String, title: "Article title" },
    label: { type: ControlType.String, title: "Label", defaultValue: "Share" },
    row: { type: ControlType.Boolean, title: "In a row", defaultValue: false },
})
