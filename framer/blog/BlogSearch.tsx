import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react"
import { addPropertyControls, ControlType } from "framer"
import { BLOG_CSS, find, INDUSTRIES, isCanvas, isFiltered, resetBlog, RESULTS_ID, results, setBlog, toResults, TOPICS, useBlog, useReveal, whole, type Query } from "./BlogParts.tsx"

const CSS = `
.bl-search { z-index: 3; }
.bl-search h2 { margin-top: 24px; font-size: 64px; line-height: 1.05; }
.bl-search .bar { display: flex; align-items: center; gap: 16px; box-sizing: border-box; height: 68px; margin: 24px 0 0; padding: 0 8px 0 24px; border: 1px solid #39393b; border-radius: 999px; background: #171819; transition: border-color .2s ease; }
.bl-search .bar:focus-within { border-color: #fcfcfc; }
.bl-search .bar > svg { flex: none; width: 22px; height: 22px; color: #ababab; }
.bl-search input { flex: 1 1 0; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0; background: none; color: #fcfcfc; font: 400 20px/1.5 "Instrument Sans", sans-serif; letter-spacing: -.01em; appearance: none; text-overflow: ellipsis; }
.bl-search input::placeholder { color: #ababab; opacity: 1; text-overflow: ellipsis; }
.bl-search input::-webkit-search-cancel-button { display: none; }
.bl-search .filters { display: flex; justify-content: space-between; gap: 16px 24px; margin-top: 24px; }
.bl-search .group { display: flex; flex-wrap: wrap; gap: 8px; }
.bl-search .choice { display: inline-flex; align-items: center; gap: 8px; box-sizing: border-box; height: 48px; padding: 0 16px; border: 1px solid #39393b; border-radius: 999px; font-weight: 500; white-space: nowrap; transition: border-color .2s ease, background .2s ease, opacity .2s ease; }
.bl-search .choice .n { font-family: "Doto", monospace; font-weight: 600; color: #ababab; }
.bl-search .choice[aria-pressed="true"] { border-color: #e11438; background: #e11438; }
.bl-search .choice[aria-pressed="true"] .n { color: #fcfcfc; }
.bl-search .none { opacity: .4; }
.bl-search .drop { position: relative; }
.bl-search .drop .choice { background: #171819; padding-right: 14px; }
.bl-search .drop svg { flex: none; width: 16px; height: 16px; color: #ababab; }
.bl-search .drop svg:last-child { transition: rotate .25s ease; }
.bl-search .drop.open svg:last-child { rotate: 180deg; }
.bl-search .menu { position: absolute; right: 0; top: calc(100% + 8px); box-sizing: border-box; width: 248px; max-height: 420px; overflow-y: auto; padding: 8px; border: 1px solid #39393b; border-radius: 14px; background: #171819; box-shadow: 0 24px 48px rgba(0,0,0,.6); opacity: 0; visibility: hidden; translate: 0 -6px; transition: opacity .2s ease, translate .2s ease, visibility .2s; }
.bl-search .open .menu { opacity: 1; visibility: visible; translate: 0 0; }
.bl-search .option { display: flex; justify-content: space-between; box-sizing: border-box; width: 100%; padding: 9px 12px; border-radius: 8px; font-size: 14px; text-align: left; }
.bl-search .option .n { font-family: "Doto", monospace; font-weight: 600; color: #ababab; }
.bl-search .option[aria-pressed="true"] { background: #e11438; }
.bl-search .option[aria-pressed="true"] .n { color: #fcfcfc; }
.bl-search .line { display: flex; gap: 16px; margin-top: 24px; padding-top: 16px; border-top: 1px solid #39393b; scroll-margin-top: 110px; font-size: 14px; line-height: 1.5; color: #ababab; }
.bl-search .line > :last-child { margin-left: auto; }
.bl-search .clear { padding: 0; color: #fcfcfc; font-weight: 500; text-decoration: underline; text-decoration-color: #e11438; text-underline-offset: 4px; }
.bl-search .nothing { padding: 48px 0 0; font-size: 20px; color: #ababab; }
@media (hover: hover) { .bl-search .choice:not([aria-pressed="true"]):hover { border-color: #fcfcfc; } .bl-search .option:not([aria-pressed="true"]):hover { background: #28282a; } }
@container (max-width: 1099px) { .bl-search .filters { flex-wrap: wrap; } }
@container (max-width: 1023px) { .bl-search h2 { font-size: 56px; } }
@container (max-width: 600px) {
  .bl-search h2 { font-size: 42px; }
  .bl-search .bar { gap: 10px; padding-left: 18px; }
  .bl-search input { font-size: 16px; }
  .bl-search .drops { flex-wrap: nowrap; width: 100%; }
  .bl-search .drop { flex: 1 1 0; min-width: 0; }
  .bl-search .drop .choice { width: 100%; }
  .bl-search .drop .label { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: left; }
  .bl-search .drop:first-child .menu { left: 0; right: auto; }
}
`
const icon = (children: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
const ICONS = {
    search: icon(<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>),
    topic: icon(<path d="M3 6h18M7 12h10M10 18h4" />),
    month: icon(<><path d="M8 2v4M16 2v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></>),
    down: icon(<path d="m6 9 6 6 6-6" />),
}

function Dropdown({ name, all, values, value, count, onPick }: { name: "topic" | "month"; all: string; values: string[]; value: string; count: (value: string) => number; onPick: (value: string) => void }) {
    const [open, setOpen] = useState(false)
    const box = useRef<HTMLDivElement>(null)
    const button = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        if (!open) return
        const outside = (event: PointerEvent) => !box.current?.contains(event.target as Node) && setOpen(false)
        document.addEventListener("pointerdown", outside)
        return () => document.removeEventListener("pointerdown", outside)
    }, [open])
    const close = () => {
        setOpen(false)
        button.current?.focus({ preventScroll: true })
    }
    return (
        <div ref={box} className={`drop${open ? " open" : ""}`} onKeyDown={(event: KeyboardEvent) => event.key === "Escape" && open && close()}>
            <button ref={button} type="button" className="choice" aria-expanded={open} onClick={() => setOpen(!open)}>{ICONS[name]}<span className="label">{value || all}</span>{ICONS.down}</button>
            <div className="menu" role="group" aria-label={all} data-lenis-prevent="">
                {["", ...values].map((option) => {
                    const n = count(option)
                    return <button key={option} type="button" className={`option${n ? "" : " none"}`} aria-pressed={value === option} onClick={() => { close(); onPick(option) }}><span>{option || all}</span><span className="n">{n || ""}</span></button>
                })}
            </div>
        </div>
    )
}

interface Props { kicker?: string; title?: string; titleRed?: string; example?: string; style?: CSSProperties }

/**
 * Search box and filters of the blog. Works on the article list below it.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function BlogSearch({ kicker = "Search", title = "Find an", titleRed = "article.", example = "dashboard design", style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const state = useBlog(whole)
    const { found, shown, page } = results(state)
    const ready = state.posts.length > 0
    const months = [...new Set(state.posts.map((p) => p.month))]
    const update = (change: Partial<Query>) => setBlog({ page: 1, ...change })

    // The filters live in the address, so a filtered list can be shared and survives going back.
    const loaded = useRef(false)
    useEffect(() => {
        if (isCanvas()) return
        const params = new URLSearchParams(window.location.search)
        const known = (key: string, list: string[]) => (list.includes(params.get(key) || "") ? params.get(key)! : "")
        setBlog({ q: params.get("q") || "", industry: known("industry", Object.keys(INDUSTRIES)), topic: known("topic", TOPICS), month: params.get("month") || "", page: Math.max(1, Math.floor(Number(params.get("page"))) || 1) })
        return resetBlog
    }, [])
    useEffect(() => {
        if (!ready || isCanvas()) return
        if (!loaded.current) {
            loaded.current = true
            if (state.month && !months.includes(state.month)) return setBlog({ month: "" })
        }
        const url = new URL(window.location.href)
        ;(["q", "industry", "topic", "month"] as const).forEach((key) => (state[key] ? url.searchParams.set(key, state[key]) : url.searchParams.delete(key)))
        if (page > 1) url.searchParams.set("page", String(page))
        else url.searchParams.delete("page")
        if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url)
    }, [ready, state.q, state.industry, state.topic, state.month, page])

    const byIndustry = find(state, "industry")
    const byTopic = find(state, "topic")
    const byMonth = find(state, "month")
    return (
        <div ref={ref} className="bl-925 bl-search" style={style}>
            <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />
            <div data-r=""><span className="pill dot">{kicker}</span></div>
            <h2 data-r="" style={{ "--i": 1 } as CSSProperties}>{title} <em>{titleRed}</em></h2>
            <form className="bar" role="search" onSubmit={(event) => { event.preventDefault(); toResults() }}>
                {ICONS.search}
                <input type="search" aria-label="Search articles" placeholder={`Search ${ready ? `${state.posts.length} ` : ""}articles, e.g. ${example}`} value={state.q} onChange={(event) => update({ q: event.target.value })} onKeyDown={(event) => event.key === "Escape" && update({ q: "" })} />
                <button type="submit" className="red-button">Search</button>
            </form>
            <div className="filters">
                <div className="group" role="group" aria-label="Industry">
                    {["", ...Object.keys(INDUSTRIES)].map((name) => {
                        const n = name ? byIndustry.filter((p) => p.industries.includes(name)).length : byIndustry.length
                        return <button key={name} type="button" className={`choice${ready && !n ? " none" : ""}`} aria-pressed={state.industry === name} onClick={() => update({ industry: name })}>{name || "All"}{ready && <span className="n">{n}</span>}</button>
                    })}
                </div>
                <div className="group drops">
                    <Dropdown name="topic" all="All topics" values={TOPICS} value={state.topic} count={(v) => (v ? byTopic.filter((p) => p.topics.includes(v)).length : byTopic.length)} onPick={(topic) => update({ topic })} />
                    <Dropdown name="month" all="Any date" values={months} value={state.month} count={(v) => (v ? byMonth.filter((p) => p.month === v).length : byMonth.length)} onPick={(month) => update({ month })} />
                </div>
            </div>
            <div className="line" id={RESULTS_ID}>
                <p aria-live="polite">{ready ? `Showing ${shown.length} of ${found.length} articles` : "All articles"}</p>
                {isFiltered(state) && <button type="button" className="clear" onClick={() => update({ q: "", industry: "", topic: "", month: "" })}>Clear filters</button>}
                <p>Newest first</p>
            </div>
            {ready && !shown.length && <p className="nothing">No articles match. Try another word or clear the filters.</p>}
        </div>
    )
}

addPropertyControls(BlogSearch, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Search" },
    title: { type: ControlType.String, title: "Title", defaultValue: "Find an" },
    titleRed: { type: ControlType.String, title: "Red part", defaultValue: "article." },
    example: { type: ControlType.String, title: "Example", defaultValue: "dashboard design" },
})
