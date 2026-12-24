import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Go, INDUSTRY_CSS, rows, useReveal } from "./IndustryParts.tsx"

const ICONS: Record<string, string> = {
    wallet: `<path transform="translate(2.33 2.33)" d="M19.83 5.83V2.33C19.83 2.02 19.71 1.72 19.49 1.50C19.27 1.28 18.97 1.16 18.66 1.16H3.50C2.88 1.16 2.28 1.41 1.85 1.85C1.41 2.28 1.16 2.88 1.16 3.49C1.16 4.11 1.41 4.71 1.85 5.14C2.28 5.58 2.88 5.83 3.50 5.83H19.83ZM19.83 5.83H21.00C21.30 5.83 21.60 5.95 21.82 6.17C22.04 6.39 22.16 6.69 22.16 6.99V11.66M22.16 11.66H18.66C18.04 11.66 17.45 11.91 17.01 12.35C16.57 12.78 16.33 13.38 16.33 14C16.33 14.61 16.57 15.21 17.01 15.64C17.45 16.08 18.04 16.33 18.66 16.33H22.16C22.47 16.33 22.77 16.21 22.99 15.99C23.21 15.77 23.33 15.47 23.33 15.16V12.83C23.33 12.52 23.21 12.22 22.99 12.00C22.77 11.78 22.47 11.66 22.16 11.66Z"/><path transform="translate(2.33 4.67)" d="M1.16 1.16V17.5C1.16 18.11 1.41 18.71 1.85 19.14C2.28 19.58 2.88 19.83 3.50 19.83H21.00C21.30 19.83 21.60 19.71 21.82 19.49C22.04 19.27 22.16 18.97 22.16 18.66V14"/>`,
    coins: `<path transform="translate(1.17 10.8)" d="M14.86 9.89C14.51 11.05 13.87 12.09 12.99 12.93C12.12 13.76 11.04 14.36 9.87 14.65C8.69 14.95 7.46 14.93 6.30 14.61C5.13 14.29 4.07 13.67 3.21 12.81C2.36 11.96 1.74 10.89 1.42 9.73C1.09 8.56 1.08 7.33 1.37 6.16C1.67 4.99 2.26 3.91 3.10 3.03C3.93 2.16 4.98 1.51 6.14 1.16"/><path transform="translate(16.33 5.83)" d="M1.16 1.16H2.33V5.83"/><path transform="translate(5.99 15.48)" d="M1.16 1.75L2.17 1.16L4.51 5.20"/><path transform="translate(10.5 1.17)" d="M15.16 8.16C15.16 12.03 12.03 15.16 8.16 15.16C4.30 15.16 1.16 12.03 1.16 8.16C1.16 4.30 4.30 1.16 8.16 1.16C12.03 1.16 15.16 4.30 15.16 8.16Z"/>`,
    users: `<path transform="translate(1.17 16.33)" d="M17.50 8.16V5.83C17.50 4.59 17.00 3.40 16.13 2.53C15.25 1.65 14.07 1.16 12.83 1.16H5.83C4.59 1.16 3.40 1.65 2.53 2.53C1.65 3.40 1.16 4.59 1.16 5.83V8.16"/><path transform="translate(17.5 2.48)" d="M1.16 1.16C2.16 1.42 3.05 2.01 3.68 2.82C4.31 3.64 4.66 4.65 4.66 5.68C4.66 6.71 4.31 7.72 3.68 8.54C3.05 9.35 2.16 9.94 1.16 10.20"/><path transform="translate(21 16.48)" d="M4.66 8.01V5.68C4.66 4.64 4.32 3.64 3.68 2.82C3.05 2.00 2.16 1.42 1.16 1.16"/><path transform="translate(4.67 2.33)" d="M10.50 5.83C10.50 8.41 8.41 10.5 5.83 10.5C3.25 10.5 1.16 8.41 1.16 5.83C1.16 3.25 3.25 1.16 5.83 1.16C8.41 1.16 10.50 3.25 10.50 5.83Z"/>`,
    building: `<path transform="translate(10.5 12.83)" d="M1.16 1.16H5.83"/><path transform="translate(10.5 8.17)" d="M1.16 1.16H5.83"/><path transform="translate(10.5 17.5)" d="M5.83 6.99V3.49C5.83 2.88 5.58 2.28 5.15 1.85C4.71 1.41 4.11 1.16 3.50 1.16C2.88 1.16 2.28 1.41 1.85 1.85C1.41 2.28 1.16 2.88 1.16 3.49V6.99"/><path transform="translate(1.17 7)" d="M5.83 4.66H3.50C2.88 4.66 2.28 4.91 1.85 5.35C1.41 5.78 1.16 6.38 1.16 6.99V15.16C1.16 15.78 1.41 16.37 1.85 16.81C2.28 17.25 2.88 17.5 3.50 17.5H22.16C22.78 17.5 23.37 17.25 23.81 16.81C24.25 16.37 24.50 15.78 24.50 15.16V3.49C24.50 2.88 24.25 2.28 23.81 1.85C23.37 1.41 22.78 1.16 22.16 1.16H19.83"/><path transform="translate(5.83 2.33)" d="M1.16 22.16V3.49C1.16 2.88 1.41 2.28 1.85 1.85C2.28 1.41 2.88 1.16 3.50 1.16H12.83C13.45 1.16 14.04 1.41 14.48 1.85C14.92 2.28 15.16 2.88 15.16 3.49V22.16"/>`,
    vote: `<path transform="translate(9.33 10.5)" d="M1.16 3.49L3.50 5.83L8.16 1.16"/><path transform="translate(4.67 4.67)" d="M1.16 3.49C1.16 2.21 2.21 1.16 3.50 1.16H15.16C15.78 1.16 16.37 1.41 16.81 1.85C17.25 2.28 17.50 2.88 17.50 3.49V17.5H1.16V3.49Z"/><path transform="translate(1.17 21)" d="M24.50 1.16H1.16"/>`,
}
const NAMES = Object.keys(ICONS)

const CSS = `
.sv-925.in-principles { overflow: hidden; }
.sv-925.in-principles .lines { position: absolute; right: 0; top: 0; width: 700px; max-width: 100%; height: 260px; background: repeating-linear-gradient(109deg, rgba(255,255,255,.09) 0 1px, transparent 1px 11px); -webkit-mask: linear-gradient(20deg, transparent 45%, #000); mask: linear-gradient(20deg, transparent 45%, #000); }
.sv-925.in-principles h2 { max-width: 840px; margin-top: 22px; text-wrap: pretty; color: rgba(252,252,252,.45); }
.sv-925.in-principles h2 b { font-weight: 400; color: #fcfcfc; }
.sv-925.in-principles .cta { display: flex; justify-content: flex-end; margin-top: 24px; padding-right: 88px; }
.sv-925.in-principles ul { display: grid; grid-template-columns: repeat(var(--cells), minmax(0, 1fr)); margin-top: 64px; border: 1px solid rgba(255,255,255,.16); border-radius: 14px; overflow: hidden; }
.sv-925.in-principles li { padding: 30px 23px 26px; border-left: 1px solid rgba(255,255,255,.16); transition: background .3s ease; }
.sv-925.in-principles li:first-child { border-left: 0; }
.sv-925.in-principles svg { display: block; width: 28px; height: 28px; overflow: visible; }
.sv-925.in-principles .copy { margin-top: 44px; line-height: 22px; color: rgba(252,252,252,.6); }
.sv-925.in-principles .copy > * { display: inline; }
.sv-925.in-principles h3 { font: inherit; font-weight: 500; color: #fcfcfc; }
@media (hover: hover) { .sv-925.in-principles li:hover { background: rgba(252,252,252,.05); } .sv-925.in-principles li svg { transition: translate .35s cubic-bezier(.22,1,.36,1); } .sv-925.in-principles li:hover svg { translate: 0 -6px; } }
@container (max-width: 1023px) {
  .sv-925.in-principles .cta { justify-content: flex-start; margin-top: 32px; padding: 0; }
  .sv-925.in-principles ul { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 48px; }
  .sv-925.in-principles li:nth-child(odd) { border-left: 0; }
  .sv-925.in-principles li:nth-child(odd):last-child { grid-column: 1 / -1; }
  .sv-925.in-principles li:nth-child(n + 3) { border-top: 1px solid rgba(255,255,255,.16); }
}
@container (max-width: 600px) {
  .sv-925.in-principles ul { grid-template-columns: minmax(0, 1fr); margin-top: 40px; }
  .sv-925.in-principles li { padding: 24px; border-left: 0; }
  .sv-925.in-principles li + li { border-top: 1px solid rgba(255,255,255,.16); }
  .sv-925.in-principles .copy { margin-top: 20px; }
}
`

interface Props { kicker?: string; title?: string; items?: string; button?: string; style?: CSSProperties }

/**
 * A large grey statement with its key words in white, and a row of cells with an icon each.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryPrinciples({ kicker, title, items, button = "Book a session", style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    const cells = rows(items)
    return (
        <section ref={ref} className="sv-925 in-principles" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="lines" aria-hidden="true" />
            <div className="inner">
                {kicker && <div data-r=""><span className="pill">{kicker}</span></div>}
                <h2 data-r="" style={{ "--i": 1 } as CSSProperties}>{title.split("*").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</h2>
                <div className="cta" data-r="" style={{ "--i": 2 } as CSSProperties}><Go to="#book-call" className="button red">{button}</Go></div>
                <ul data-r="" style={{ "--cells": cells.length } as CSSProperties}>
                    {cells.map(([name, text, icon], i) => (
                        <li key={i}>
                            <svg viewBox="0 0 28 28" fill="none" stroke="#e11438" strokeWidth="2.33" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[icon] || ICONS[NAMES[i % NAMES.length]] }} />
                            <div className="copy"><h3>{name}</h3><p>: {text}</p></div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

addPropertyControls(IndustryPrinciples, {
    kicker: { type: ControlType.String, title: "Label" },
    title: { type: ControlType.String, title: "Statement", displayTextArea: true, description: "Grey, with the words between *asterisks* in white" },
    items: { type: ControlType.String, title: "Items", displayTextArea: true, description: "One per line: Title | Text | Icon (wallet, coins, users, building or vote; optional)" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
})
