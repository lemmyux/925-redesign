import { useEffect, useRef, useSyncExternalStore } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

export const BLOG_CSS = `
.bl-925 { container-type: inline-size; position: relative; width: 100%; color: #fcfcfc; font: 400 16px/1.6 "Instrument Sans", sans-serif; letter-spacing: -.01em; }
:where(.bl-925) :where(h1, h2, h3, p) { margin: 0; padding: 0; }
.bl-925 h1, .bl-925 h2 { font-family: "Instrument Serif", serif; font-weight: 400; letter-spacing: -.03em; color: #fcfcfc; }
.bl-925 em { font-style: italic; color: #e11438; }
.bl-925 a { color: inherit; text-decoration: none; }
.bl-925 button { margin: 0; border: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; cursor: pointer; }
.bl-925 .pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border: 1px solid #39393b; border-radius: 999px; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: #d6d6d6; }
.bl-925 .pill.dot::before { content: ""; width: 6px; height: 6px; background: #e11438; }
.bl-925 .small { font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: #ababab; }
.bl-925 .red-button { display: inline-flex; flex: none; align-items: center; height: 50px; padding: 0 20px; border-radius: 999px; background: #e11438; color: #fcfcfc; font-size: 16px; font-weight: 500; white-space: nowrap; transition: background .25s ease, color .25s ease; }
.bl-925 :is(a, button):focus-visible { outline: 2px solid #fcfcfc; outline-offset: 3px; }
@media (hover: hover) { .bl-925 .red-button:hover { background: #fcfcfc; color: #e11438; } }
.bl-925[data-anim] [data-r] { opacity: 0; translate: 0 28px; transition: opacity .7s ease, translate .9s cubic-bezier(.22,1,.36,1); transition-delay: calc(var(--i, 0) * .09s); }
.bl-925[data-anim] [data-r][data-on] { opacity: 1; translate: none; }
@media (prefers-reduced-motion: reduce) { .bl-925[data-anim] [data-r] { opacity: 1; translate: none; transition: none; } }
`

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const day = (value?: string) => {
    const date = new Date(value || "")
    return Number.isNaN(date.getTime()) ? null : date
}
/** Dates are read in UTC, so the server and every visitor show the same day. */
export const longDate = (value?: string) => {
    const d = day(value)
    return d ? `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : ""
}
export const shortDate = (value?: string) => {
    const d = day(value)
    return d ? `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()}` : ""
}
export const monthOf = (value?: string) => {
    const d = day(value)
    return d ? `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : ""
}

// The CMS has no categories, so both filters are read from the article titles.
export const INDUSTRIES: Record<string, RegExp> = {
    AI: /\bAI\b|\bLLM|agentic|copilot|chatbot|GPT|human-in-the-loop|claude|vibe coding|\bMCP\b|prompt/i,
    SaaS: /SaaS|B2B/i,
    Fintech: /fintech|bank|payment|financ|trading|wallet/i,
    Web3: /web3|crypto|\bdefi\b|blockchain|\bNFT|\bdapp/i,
    Healthtech: /health|medical|patient|clinic/i,
}
const TOPIC_WORDS: Record<string, RegExp> = {
    Pricing: /pric|cost|budget|\brates\b|retainer/i,
    Agencies: /agenc|studios?\b|alternatives|\bfirms?\b|hire|hiring|freelanc/i,
    "AI UX": /\bAI\b|\bLLM|agentic|copilot|chatbot|human-in-the-loop/i,
    "Web design": /website|landing page|web design|homepage|framer|webflow/i,
    Branding: /brand|logo/i,
}
export const TOPICS = [...Object.keys(TOPIC_WORDS), "Guides"]
const matches = (title: string, map: Record<string, RegExp>) => Object.keys(map).filter((name) => map[name].test(title))
export const industriesOf = (title: string) => matches(title, INDUSTRIES)
export const topicsOf = (title: string) => {
    const found = matches(title, TOPIC_WORDS)
    return found.length ? found : ["Guides"]
}

export const PER_PAGE = 6
export interface Post { title: string; slug: string; month: string; industries: string[]; topics: string[]; /** Place in the list, from 1 */ place: number; cover: number }
export interface Query { q: string; industry: string; topic: string; month: string; page: number }
interface State extends Query { posts: Post[]; pictures: number }

const EMPTY: State = { q: "", industry: "", topic: "", month: "", page: 1, posts: [], pictures: 0 }
let state = EMPTY
const listeners = new Set<() => void>()
const subscribe = (run: () => void) => {
    listeners.add(run)
    return () => void listeners.delete(run)
}
export const setBlog = (change: Partial<State>) => {
    state = { ...state, ...change }
    listeners.forEach((run) => run())
}
export const resetBlog = () => setBlog(EMPTY)
/** Shared by the search, the list and the page numbers. */
export function useBlog<T>(pick: (state: State) => T): T {
    return useSyncExternalStore(subscribe, () => pick(state), () => pick(EMPTY))
}
export const whole = (s: State) => s

export function find(s: State, skip?: keyof Query): Post[] {
    const words = s.q.toLowerCase().split(/\s+/).filter(Boolean)
    return s.posts.filter(
        (p) =>
            (skip === "industry" || !s.industry || p.industries.includes(s.industry)) &&
            (skip === "topic" || !s.topic || p.topics.includes(s.topic)) &&
            (skip === "month" || !s.month || p.month === s.month) &&
            words.every((word) => `${p.title} ${p.topics.join(" ")} ${p.industries.join(" ")}`.toLowerCase().includes(word))
    )
}
export const isFiltered = (s: Query) => !!(s.q || s.industry || s.topic || s.month)

/** The articles on the current page. Unfiltered, the newest one is already the big one at the top. */
export function results(s: State) {
    const found = find(s)
    const list = isFiltered(s) ? found : found.slice(1)
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
    const page = Math.min(Math.max(1, s.page), pages)
    return { found, pages, page, shown: list.slice((page - 1) * PER_PAGE, page * PER_PAGE) }
}

/** Which picture an article shows: its own, or the next free one when two on the same page would match. */
export function coverFor(s: State, slug: string): number | null {
    const { shown } = results(s)
    if (!s.pictures || !shown.some((p) => p.slug === slug)) return null
    const used = new Set<number>()
    for (const post of shown) {
        let cover = post.cover
        for (let i = 0; used.has(cover) && i < s.pictures; i++) cover = (cover + 1) % s.pictures
        used.add(cover)
        if (post.slug === slug) return cover
    }
    return null
}

export interface Cover { image?: { src: string; srcSet?: string; alt?: string }; about?: string; article?: string }
const COVER_KEY = "bl-cover:"
/** The article keeps the picture its card had in the list. */
export const saveCover = (slug: string, cover: number) => {
    try {
        sessionStorage.setItem(COVER_KEY + slug, String(cover))
    } catch {
        // Private windows may refuse storage: the article then uses its usual picture.
    }
}
export const savedCover = (slug: string, count: number): number | null => {
    try {
        const value = sessionStorage.getItem(COVER_KEY + slug)
        return value && Number(value) < count ? Number(value) : null
    } catch {
        return null
    }
}
/** The picture an article gets by itself: the one set only for it, or always the same one of the rest. */
export function usualCover(covers: Cover[], slug: string) {
    const own = covers.findIndex((c) => c.article && c.article === slug)
    if (own >= 0) return own
    const free = covers.map((_, i) => i).filter((i) => !covers[i].article)
    const sum = [...slug].reduce((n, letter) => (n * 31 + letter.charCodeAt(0)) >>> 0, 7)
    return free.length ? free[sum % free.length] : 0
}

export const RESULTS_ID = "articles"
export const toResults = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById(RESULTS_ID)?.scrollIntoView({ behavior: still ? "auto" : "smooth" })
}

export const isCanvas = () => RenderTarget.current() === RenderTarget.canvas

/** Slides in everything marked data-r as it scrolls into view. The text is visible without JavaScript. */
export function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null)
    useEffect(() => {
        const root = ref.current
        if (!root || isCanvas()) return
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const el = entry.target as HTMLElement
                if (entry.isIntersecting) el.setAttribute("data-on", "")
                else if (entry.boundingClientRect.top > 0) el.removeAttribute("data-on")
            })
        }, { rootMargin: "0px 0px -8% 0px" })
        root.setAttribute("data-anim", "")
        root.querySelectorAll("[data-r]").forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])
    return ref
}

/**
 * Shared parts of the blog page. Not for use on the canvas.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function BlogParts() {
    return null
}
addPropertyControls(BlogParts, { note: { type: ControlType.String, title: "Note", defaultValue: "Shared code of the blog page" } })
