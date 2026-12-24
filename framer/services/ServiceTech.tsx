import { useId, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

const SHAPES = ["M40 0H80V40H120V80H80V120H40V80H0V40H40V0ZM46 46H74V74H46V46Z", "M59.0884 0L67.2151 13.911L79.6096 3.61844L82.4884 19.47L97.6556 14.0373L94.9393 29.9175L111.05 30L103.066 43.9935L118.177 49.5811L105.888 60L118.177 70.4189L103.066 76.0065L111.05 90L94.9393 90.0825L97.6556 105.963L82.4884 100.53L79.6096 116.382L67.2151 106.089L59.0884 120L50.9616 106.089L38.5672 116.382L35.6884 100.53L20.5211 105.963L23.2375 90.0825L7.12685 90L15.1108 76.0065L-8.7738e-05 70.4189L12.2884 60L-8.7738e-05 49.5811L15.1108 43.9935L7.12685 30L23.2375 29.9175L20.5211 14.0373L35.6884 19.47L38.5672 3.61844L50.9616 13.911L59.0884 0Z", "M0 0H120V120H0V0ZM60 18L102 60L60 102L18 60L60 18Z", "M60 0L120 60L60 120L0 60L60 0ZM42 42H78V78H42V42Z"]

const CSS = `
.sv-925.sv-tech ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin-top: 64px; }
.sv-925.sv-tech li:nth-child(even) { margin-top: 200px; }
.sv-925.sv-tech svg { display: block; width: 120px; height: 120px; margin: 0 0 40px 34px; animation: sv-float 6s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -1.4s); transition: rotate .8s cubic-bezier(.22,1,.36,1); }
@keyframes sv-float { from { translate: 0 -5px; } to { translate: 0 5px; } }
@media (hover: hover) { .sv-925.sv-tech li:hover svg { rotate: 90deg; } }
.sv-925.sv-tech .number { display: block; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.2); font: 600 14px/17px "Doto", monospace; letter-spacing: 0; color: #e11438; }
.sv-925.sv-tech h3 { margin-top: 7px; font: 400 36px/44px "Instrument Sans", sans-serif; letter-spacing: -.03em; }
.sv-925.sv-tech li p { max-width: 237px; margin-top: 8px; font-size: 14px; line-height: 1.5; color: rgba(255,255,255,.7); }
@container (max-width: 1160px) { .sv-925.sv-tech h3 { font-size: 28px; line-height: 36px; } }
@container (max-width: 1023px) { .sv-925.sv-tech ul { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 56px; margin-top: 48px; } .sv-925.sv-tech li:nth-child(even) { margin-top: 0; } .sv-925.sv-tech svg { margin-left: 0; } .sv-925.sv-tech li p { max-width: 300px; } }
@container (max-width: 600px) { .sv-925.sv-tech ul { grid-template-columns: minmax(0, 1fr); row-gap: 40px; margin-top: 40px; } .sv-925.sv-tech svg { width: 80px; height: 80px; margin-bottom: 24px; } }
@media (prefers-reduced-motion: reduce) { .sv-925.sv-tech svg { animation: none; transition: none; } }
`

interface Props { kicker?: string; title?: string; text?: string; note?: string; items?: string; style?: CSSProperties }

/**
 * Four parts of the technology at staggered heights, each with a floating metal shape.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceTech({ kicker = "Technology we use", title, text, note, items, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const id = useId()
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-tech" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} note={note} accent />
                <ul>
                    {rows(items).map(([name, detail], i) => (
                        <li key={i} data-r="" style={{ "--i": i } as CSSProperties}>
                            <svg viewBox="0 0 120 120" aria-hidden="true">
                                <defs><linearGradient id={`${id}${i}`} x1="17" y1="17" x2="103" y2="103" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset=".35" stopColor="#595959" /><stop offset=".6" stopColor="#e6e6e6" /><stop offset="1" stopColor="#e11438" /></linearGradient></defs>
                                <path d={SHAPES[i % SHAPES.length]} fillRule="evenodd" fill={`url(#${id}${i})`} />
                            </svg>
                            <span className="number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{name}</h3>
                            <p>{detail}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

addPropertyControls(ServiceTech, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Technology we use" },
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    note: { type: ControlType.String, title: "Small text", displayTextArea: true },
    items: { type: ControlType.String, title: "Items", displayTextArea: true, description: "One per line: Title | Text" },
})
