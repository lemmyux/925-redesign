import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link, RenderTarget } from "framer"

export const CASE_CSS = `
.cs-925 { container-type: inline-size; position: relative; width: 100%; color: #fcfcfc; font: 400 16px/1.5 "Instrument Sans", sans-serif; letter-spacing: -.01em; }
:where(.cs-925) :where(h1, h2, h3, p) { margin: 0; padding: 0; }
.cs-925 a { color: inherit; text-decoration: none; }
.cs-925 .n { font-family: "Doto", monospace; font-weight: 700; letter-spacing: 0; }
.cs-925 .small { font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; }
.cs-925 .button { display: inline-flex; flex: none; align-items: center; gap: 6px; box-sizing: border-box; height: 50px; margin: 0; padding: 0 20px; border: 0; border-radius: 999px; background: #e11438; color: #fcfcfc; font: 500 16px/1 "Instrument Sans", sans-serif; letter-spacing: -.01em; white-space: nowrap; cursor: pointer; transition: background .25s ease, color .25s ease; }
.cs-925 .button.white { background: #fcfcfc; color: #e11438; }
.cs-925 .button svg { width: 16px; height: 16px; }
.cs-925 :is(a, button):focus-visible { outline: 2px solid #fcfcfc; outline-offset: 3px; }
@media (hover: hover) { .cs-925 .button:hover { background: #fcfcfc; color: #e11438; } .cs-925 .button.white:hover { background: #e11438; color: #fcfcfc; } }
.cs-925[data-anim] [data-r] { opacity: 0; translate: 0 28px; transition: opacity .7s ease, translate .9s cubic-bezier(.22,1,.36,1); transition-delay: calc(var(--i, 0) * .09s); }
.cs-925[data-anim] [data-r][data-on] { opacity: 1; translate: none; }
@media (prefers-reduced-motion: reduce) { .cs-925[data-anim] [data-r] { opacity: 1; translate: none; transition: none; } }
`

export const CARD_CSS = `
.cs-925 .card { position: relative; }
.cs-925 .cover { position: relative; aspect-ratio: 558 / 400; border-radius: 4px; overflow: hidden; background: #171819; }
.cs-925 .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale 1.2s cubic-bezier(.22,1,.36,1); }
.cs-925 .open { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 88px; height: 88px; margin: -44px 0 0 -44px; border-radius: 999px; background: #fcfcfc; color: #171819; opacity: 0; scale: .6; transition: opacity .25s ease, scale .45s cubic-bezier(.22,1,.36,1); }
.cs-925 .open svg { width: 32px; height: 32px; }
.cs-925 .about { display: flex; justify-content: space-between; gap: 24px; margin-top: 16px; }
.cs-925 .card h2 { font: 500 24px/1.2 "Instrument Sans", sans-serif; letter-spacing: -.01em; color: #fcfcfc; text-wrap: balance; }
.cs-925 .card h2 a::after { content: ""; position: absolute; inset: 0; z-index: 1; }
.cs-925 .card h2 a:focus-visible { outline: 0; }
.cs-925 .card:has(a:focus-visible) { outline: 2px solid #fcfcfc; outline-offset: 6px; border-radius: 4px; }
.cs-925 .card .services { margin-top: 8px; font-size: 14px; letter-spacing: 0; color: #f2f2f2; }
.cs-925 .card .year { flex: none; font-size: 14px; line-height: 29px; color: #f2f2f2; }
@media (hover: hover) { .cs-925 .card.linked:hover .cover img { scale: 1.03; } .cs-925 .card.linked:hover .open { opacity: 1; scale: 1; } }
`

/** How many projects each step shows. */
export const STEP = 6
interface State { /** Slugs already in the first grid */ featured: string[]; /** Published projects in the CMS that are not in the first grid */ others: string[]; first: number; shown: number }
const EMPTY: State = { featured: [], others: [], first: STEP, shown: 0 }
let state = EMPTY
const listeners = new Set<() => void>()
const subscribe = (run: () => void) => {
    listeners.add(run)
    return () => void listeners.delete(run)
}
export const setCases = (change: Partial<State>) => {
    state = { ...state, ...change }
    listeners.forEach((run) => run())
}
/** Shared by the title, the grids and the counter. */
export const useCases = () => useSyncExternalStore(subscribe, () => state, () => EMPTY)
/** All projects on the page. Until the CMS list is read, the number typed in Framer is used. */
export const totalOf = (s: State, typed: number) => (s.others.length ? s.first + s.others.length : typed)

export const two = (n: number) => String(n).padStart(2, "0")
/** Numbers are always in Doto. */
export const numbers = (text = ""): ReactNode => text.split(/(\d[\d,.]*)/).map((part, i) => (i % 2 ? <span key={i} className="n">{part}</span> : part))
export const isCanvas = () => RenderTarget.current() === RenderTarget.canvas
export const arrow = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" /></svg>

export interface Project { name?: string; services?: string; year?: string; cover?: { src: string; srcSet?: string; alt?: string }; about?: string; link?: string; /** Address of the project in the CMS, to not show it twice */ slug?: string }

export function Card({ project, i = 0 }: { project: Project; i?: number }) {
    const { name = "Project", services, year, cover, about, link } = project
    return (
        <article className={`card${link ? " linked" : ""}`} data-r="" style={{ "--i": i } as CSSProperties}>
            <div className="cover">
                {cover?.src && <img src={cover.src} srcSet={cover.srcSet} sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 560px" alt={about || cover.alt || `${name}, designed by 925Studios`} loading="lazy" decoding="async" />}
                {link && <span className="open">{arrow}</span>}
            </div>
            <div className="about">
                <div>
                    <h2>{link ? <Link href={link}><a>{numbers(name)}</a></Link> : name}</h2>
                    <p className="services">{numbers(services)}</p>
                </div>
                {year && <p className="n year">{year}</p>}
            </div>
        </article>
    )
}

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
 * Shared parts of the case study page. Not for use on the canvas.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function CaseParts() {
    return null
}
addPropertyControls(CaseParts, { note: { type: ControlType.String, title: "Note", defaultValue: "Shared code of the case study page" } })
