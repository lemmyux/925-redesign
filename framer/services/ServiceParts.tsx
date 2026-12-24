import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

export const SERVICE_CSS = `
.sv-925 { container-type: inline-size; position: relative; width: 100%; background: #000; color: #fcfcfc; font: 400 16px/1.6 "Instrument Sans", sans-serif; letter-spacing: -.01em; }
.sv-925 .inner { position: relative; z-index: 1; box-sizing: border-box; max-width: 1220px; margin: 0 auto; padding: 100px 40px; }
.sv-925 h1, .sv-925 h2, .sv-925 h3, .sv-925 p, .sv-925 ul, .sv-925 ol { margin: 0; padding: 0; list-style: none; }
.sv-925 h2 { font: 400 64px/1.05 "Instrument Serif", serif; letter-spacing: -.03em; white-space: pre-line; text-wrap: balance; color: #fcfcfc; }
.sv-925 h2 em { font-style: italic; }
.sv-925 .accent em, .sv-925 h2.all-red { color: #e11438; }
.sv-925 .pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border: 1px solid #39393b; border-radius: 999px; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: #d6d6d6; }
.sv-925 .pill::before { content: ""; width: 6px; height: 6px; background: #e11438; }
.sv-925 .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
.sv-925 .head h2 { margin-top: 22px; }
.sv-925 .head .side { flex: 0 0 360px; color: #d6d6d6; }
.sv-925 .head .side p + p { margin-top: 16px; font-size: 14px; line-height: 1.5; color: #8c8c8c; white-space: pre-line; }
.sv-925 .button { display: inline-flex; flex: none; align-items: center; height: 50px; padding: 0 20px; border-radius: 999px; font-size: 16px; font-weight: 500; line-height: 1.6; white-space: nowrap; text-decoration: none; transition: background .25s ease, color .25s ease, translate .25s ease; }
.sv-925 .button.red { background: #e11438; color: #fcfcfc; }
.sv-925 .button.white { background: #fcfcfc; color: #e11438; }
.sv-925 a:focus-visible, .sv-925 button:focus-visible { outline: 2px solid #fcfcfc; outline-offset: 3px; }
@media (hover: hover) { .sv-925 .button:hover { translate: 0 -2px; } .sv-925 .button.red:hover { background: #fcfcfc; color: #e11438; } .sv-925 .button.white:hover { background: #e11438; color: #fcfcfc; } }
.sv-925[data-anim] [data-r] { opacity: 0; translate: 0 28px; transition: opacity .7s ease, translate .9s cubic-bezier(.22,1,.36,1); transition-delay: calc(var(--i, 0) * .09s); }
.sv-925[data-anim] [data-r][data-on] { opacity: 1; translate: 0 0; }
@container (max-width: 1023px) {
  .sv-925 .inner { padding: 88px 40px; }
  .sv-925 h2 { font-size: 56px; white-space: normal; }
  .sv-925 .head { flex-direction: column; align-items: flex-start; }
  .sv-925 .head .side { flex: none; max-width: 560px; }
}
@container (max-width: 600px) {
  .sv-925 .inner { padding: 64px 20px; }
  .sv-925 h2 { font-size: 42px; }
}
@media (prefers-reduced-motion: reduce) { .sv-925[data-anim] [data-r] { opacity: 1; translate: 0 0; transition: none; } }
`

/** "One | text" per line becomes [["One", "text"], ...]. A double bar also starts a new line. */
export const rows = (value?: string): string[][] =>
    (value || "").split(/\n|\|\|/).map((line) => line.trim()).filter(Boolean).map((line) => line.split("|").map((part) => part.trim()))

/** Words between *asterisks* turn italic. */
export const styled = (value?: string): ReactNode[] =>
    (value || "").split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))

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

/** Scrolls to a section of this page, or opens another page. */
export function Go({ to, className, children }: { to: string; className?: string; children?: ReactNode }) {
    const scroll = (event: MouseEvent) => {
        const target = to.startsWith("#") && document.getElementById(to.slice(1))
        if (!target) return
        event.preventDefault()
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        target.scrollIntoView({ behavior: still ? "auto" : "smooth" })
    }
    return <a href={to} className={className} onClick={scroll}>{children}</a>
}

export interface HeadProps { kicker?: string; title?: string; text?: string; note?: string; accent?: boolean; allRed?: boolean; width?: number; button?: "none" | "red" | "white"; buttonLabel?: string }

export function Head({ kicker, title, text, note, accent, allRed, width = 756, button = "none", buttonLabel = "Book a session" }: HeadProps) {
    return (
        <div className="head">
            <div>
                {kicker && <div data-r=""><span className="pill">{kicker}</span></div>}
                <h2 data-r="" className={allRed ? "all-red" : accent ? "accent" : ""} style={{ maxWidth: width, "--i": 1 } as CSSProperties}>{styled(title)}</h2>
            </div>
            {(text || note) && <div className="side" data-r="" style={{ "--i": 2 } as CSSProperties}>{text && <p>{text}</p>}{note && <p>{note}</p>}</div>}
            {button !== "none" && <div data-r="" style={{ "--i": 2 } as CSSProperties}><Go to="#book-call" className={`button ${button}`}>{buttonLabel}</Go></div>}
        </div>
    )
}

interface Props { title?: string; text?: string; accent?: boolean; style?: CSSProperties }

/**
 * A heading with an italic part and a short text, for use inside a section.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 440
 */
export default function ServiceHeading({ title, text, accent = true, style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    if (!title) return null
    return (
        <div ref={ref} className="sv-925" style={{ ...style, background: "none" }}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS }} />
            <h2 data-r="" className={accent ? "accent" : ""} style={{ fontSize: "clamp(42px, 4.5vw, 64px)", whiteSpace: "normal" }}>{styled(title)}</h2>
            {text && <p data-r="" style={{ marginTop: 24, color: "#ababab", "--i": 1 } as CSSProperties}>{text}</p>}
        </div>
    )
}

addPropertyControls(ServiceHeading, {
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    accent: { type: ControlType.Boolean, title: "Red italic", defaultValue: true },
})
