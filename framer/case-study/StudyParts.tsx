import { type CSSProperties, type ReactNode } from "react"
import { addPropertyControls, ControlType } from "framer"
import { CASE_CSS } from "./CaseParts.tsx"

export const STUDY_CSS = CASE_CSS + `
.st-925 { background: #000; }
.st-925 .inner { box-sizing: border-box; max-width: 1220px; margin: 0 auto; padding: 100px 40px 0; }
.st-925 h2 { max-width: 960px; font: 400 64px/1.05 "Instrument Serif", serif; letter-spacing: -.03em; text-wrap: balance; }
.st-925 em { font-style: italic; }
.st-925 em.red { color: #e11438; }
.st-925 .muted { color: #ababab; }
.st-925 .pill, .st-925 .chip { display: inline-flex; align-items: center; box-sizing: border-box; border: 1px solid #39393b; border-radius: 999px; }
.st-925 .pill { gap: 8px; padding: 6px 12px; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; }
.st-925 .pill::before { content: ""; width: 6px; height: 6px; background: #e11438; }
.st-925 .chip { padding: 8px 16px; font-size: 14px; line-height: 21px; letter-spacing: 0; }
.st-925 .pill + h2 { margin-top: 24px; }
.st-925 .lead { max-width: 720px; margin-top: 24px; line-height: 1.6; color: #ababab; }
.st-925 figure { margin: 0; }
.st-925 .frame { overflow: hidden; border-radius: 4px; background: #111; }
.st-925 .frame img { display: block; width: 100%; height: auto; }
.st-925[data-anim] .frame img { scale: 1.06; transition: scale 1.6s cubic-bezier(.22,1,.36,1) .1s; }
.st-925[data-anim] [data-on] .frame img { scale: 1; }
.st-925 figcaption { display: flex; flex-direction: column; align-items: center; gap: 8px; margin-top: 16px; font-size: 14px; letter-spacing: 0; text-align: center; text-wrap: balance; color: #ababab; }
.st-925 figcaption .n { line-height: 17px; color: #e11438; }
@container (max-width: 1023px) { .st-925 .inner { padding-top: 88px; } .st-925 h2 { font-size: 52px; } }
@container (max-width: 600px) { .st-925 .inner { padding: 72px 20px 0; } .st-925 h2 { font-size: 40px; } }
@media (prefers-reduced-motion: reduce) { .st-925[data-anim] .frame img { scale: 1; transition: none; } }
`

export interface Picture { src: string; srcSet?: string; alt?: string }

/** "One | text" per line becomes [["One", "text"], ...]. */
export const rows = (value?: string): string[][] =>
    (value || "").split("\n").map((line) => line.trim()).filter(Boolean).map((line) => line.split("|").map((part) => part.trim()))

/** Words between *asterisks* turn italic, between **double asterisks** italic and red. */
export const styled = (value?: string): ReactNode[] =>
    (value || "").split(/(\*\*.+?\*\*|\*.+?\*)/s).map((part, i) => (i % 2 ? <em key={i} className={part.startsWith("**") ? "red" : undefined}>{part.replace(/\*/g, "")}</em> : part))

/** The caption of a picture ("cover", or "2.1" for feature 2, picture 1) and its number on the page. */
export const captionOf = (captions: string | undefined, key: string) => {
    const list = rows(captions)
    const at = list.findIndex(([id]) => id.toLowerCase() === key)
    return at < 0 ? undefined : { number: String(at + 1).padStart(2, "0"), text: list[at][1] }
}

interface FigureProps { picture?: Picture; caption?: { number: string; text: string }; sizes?: string; first?: boolean; i?: number }

/** A picture shown whole, with an optional numbered caption. */
export function Figure({ picture, caption, sizes = "(max-width: 1220px) 100vw, 1140px", first, i = 0 }: FigureProps) {
    if (!picture?.src) return null
    // Framer puts the size of a picture in its address: with it the space is kept free until the picture has loaded
    const [, width, height] = picture.src.match(/[?&]width=(\d+)&height=(\d+)/) || []
    return (
        <figure data-r="" style={{ "--i": i } as CSSProperties}>
            <div className="frame"><img width={width} height={height} src={picture.src} srcSet={picture.srcSet} sizes={sizes} alt={picture.alt || caption?.text || ""} loading={first ? "eager" : "lazy"} decoding="async" /></div>
            {caption && <figcaption><span className="n">{caption.number}</span>{caption.text}</figcaption>}
        </figure>
    )
}

/**
 * Shared parts of the case study detail pages. Not for use on the canvas.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function StudyParts() {
    return null
}
addPropertyControls(StudyParts, { note: { type: ControlType.String, title: "Note", defaultValue: "Shared code of the case study detail pages" } })
