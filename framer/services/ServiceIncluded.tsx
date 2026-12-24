import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

// Grid, sliders, sparkle (only used when there are five cells), code, chart.
const ICONS = ["<g transform=\"translate(4.25 4.25)\"><path d=\"M0.75 0.75H8.75V8.75H0.75V0.75Z\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(14.25 4.25)\"><path d=\"M4.75 0.75L8.75 4.75L4.75 8.75L0.75 4.75L4.75 0.75Z\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(4.25 14.25)\"><path d=\"M0.75 0.75H8.75V8.75H0.75V0.75Z\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(14.25 14.25)\"><path d=\"M0.75 0.75H8.75V8.75H0.75V0.75Z\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g>", "<g transform=\"translate(4.25 7.25)\"><path d=\"M0.75 0.75H18.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(4.25 13.25)\"><path d=\"M0.75 0.75H18.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(4.25 19.25)\"><path d=\"M0.75 0.75H18.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(9.25 5.25)\"><path d=\"M0.75 0.75V4.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(16.25 11.25)\"><path d=\"M0.75 0.75V4.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(11.25 17.25)\"><path d=\"M0.75 0.75V4.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g>", "<g transform=\"translate(3.25 3.25)\"><path d=\"M10.75 0.75C11.75 6.75 14.75 9.75 20.75 10.75C14.75 11.75 11.75 14.75 10.75 20.75C9.75 14.75 6.75 11.75 0.75 10.75C6.75 9.75 9.75 6.75 10.75 0.75Z\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g>", "<g transform=\"translate(3.25 7.25)\"><path d=\"M6.75 0.75L0.75 6.75L6.75 12.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(17.25 7.25)\"><path d=\"M0.75 0.75L6.75 6.75L0.75 12.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(11.25 5.25)\"><path d=\"M4.75 0.75L0.75 16.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g>", "<g transform=\"translate(4.25 22.25)\"><path d=\"M0.75 0.75H18.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(4.25 4.25)\"><path d=\"M0.75 18.75V0.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(7.25 7.25)\"><path d=\"M0.75 10.75L5.75 4.75L8.75 7.75L14.75 0.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g><g transform=\"translate(17.25 7.25)\"><path d=\"M0.75 0.75H4.75V4.75\" stroke=\"#E11438\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></g>"]

const CSS = `
.sv-925.sv-included { overflow: hidden; }
.sv-925.sv-included .lines { position: absolute; right: 0; top: 0; width: 700px; max-width: 100%; height: 260px; background: repeating-linear-gradient(109deg, rgba(255,255,255,.09) 0 1px, transparent 1px 11px); -webkit-mask: linear-gradient(20deg, transparent 45%, #000); mask: linear-gradient(20deg, transparent 45%, #000); }
.sv-925.sv-included ul { display: grid; grid-template-columns: repeat(var(--cells), minmax(0, 1fr)); margin-top: 64px; border: 1px solid rgba(255,255,255,.16); border-radius: 14px; overflow: hidden; }
.sv-925.sv-included li { padding: 32px 24px 40px; border-left: 1px solid rgba(255,255,255,.16); transition: background .3s ease; }
.sv-925.sv-included li:first-child { border-left: 0; }
.sv-925.sv-included svg { display: block; width: 28px; height: 28px; overflow: visible; }
.sv-925.sv-included h3 { margin-top: 44px; font: 500 16px/22px "Instrument Sans", sans-serif; letter-spacing: -.01em; }
.sv-925.sv-included li p { margin-top: 4px; line-height: 22px; color: #d6d6d6; }
@media (hover: hover) { .sv-925.sv-included li:hover { background: rgba(252,252,252,.05); } .sv-925.sv-included li svg { transition: translate .35s cubic-bezier(.22,1,.36,1); } .sv-925.sv-included li:hover svg { translate: 0 -6px; } }
@container (max-width: 1023px) { .sv-925.sv-included ul { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 48px; } .sv-925.sv-included li:nth-child(odd) { border-left: 0; } .sv-925.sv-included li:nth-child(5):last-child { grid-column: 1 / -1; } .sv-925.sv-included li:nth-child(n + 3) { border-top: 1px solid rgba(255,255,255,.16); } }
@container (max-width: 600px) { .sv-925.sv-included ul { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } .sv-925.sv-included li { padding: 24px; border-left: 0; } .sv-925.sv-included li + li { border-top: 1px solid rgba(255,255,255,.16); } .sv-925.sv-included h3 { margin-top: 24px; } }
`

interface Props { kicker?: string; title?: string; items?: string; style?: CSSProperties }

/**
 * A large statement and a row of cells, each with an icon, showing what the service includes.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceIncluded({ kicker = "What’s included", title, items, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    const cells = rows(items)
    const icons = cells.length > 4 ? ICONS : ICONS.filter((_, i) => i !== 2)
    return (
        <section ref={ref} className="sv-925 sv-included" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="lines" aria-hidden="true" />
            <div className="inner">
                <Head kicker={kicker} title={title} width={900} button="red" />
                <ul data-r="" style={{ "--cells": cells.length } as CSSProperties}>
                    {cells.map(([name, text], i) => (
                        <li key={i}>
                            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[i % icons.length] }} />
                            <h3>{name}</h3>
                            {text && <p>{text}</p>}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

addPropertyControls(ServiceIncluded, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "What’s included" },
    title: { type: ControlType.String, title: "Title" },
    items: { type: ControlType.String, title: "Items", displayTextArea: true, description: "One per line: Title | Text (the text is optional)" },
})
