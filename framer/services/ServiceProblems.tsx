import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

const PLANE = "M135.94 3.60784L137.607 0.915527L134.492 1.26168M137.607 0.915527L135.134 2.39904M62.6069 45.9155L59.8377 44.5309M62.6069 45.9155L63.0685 48.6848M62.6069 45.9155L65.0795 44.432M53.3762 41.3001L47.8377 38.5309M41.3762 35.3001L35.8377 32.5309M29.3762 29.3001L23.8377 26.5309M17.3762 23.3001L11.8377 20.5309M5.37616 17.3001L2.60693 15.9155L5.72232 15.5694M12.9915 14.7617L19.2223 14.0694M26.4915 13.2617L32.7223 12.5694M39.9916 11.7617L46.2223 11.0694M53.4915 10.2617L59.7223 9.56937M66.9915 8.76168L73.2223 8.06937M80.4915 7.26168L86.7223 6.56937M93.9915 5.76168L100.222 5.06937M107.492 4.26168L113.722 3.56937M120.992 2.76168L127.222 2.06937M64.1454 55.1463L65.0685 60.6848M66.1454 67.1463L67.0685 72.6848M68.1454 79.1463L69.0685 84.6848M70.1454 91.1463L71.0685 96.6848M72.1454 103.146L72.6069 105.916L74.2736 103.223M78.1625 96.9412L81.4958 91.5566M85.3847 85.2745L88.718 79.8899M92.6069 73.6078L95.9403 68.2232M99.8292 61.9412L103.162 56.5565M107.051 50.2745L110.385 44.8899M114.274 38.6078L117.607 33.2232M121.496 26.9412L124.829 21.5566M128.718 15.2745L132.051 9.88989M70.8487 40.9705L75.7937 38.0034M81.563 34.5419L86.508 31.5749M92.2773 28.1133L97.2223 25.1463M102.992 21.6848L107.937 18.7177M113.706 15.2562L118.651 12.2892M124.42 8.82761L129.365 5.86058"

const CSS = `
.sv-925.sv-problem { overflow: hidden; }
.sv-925.sv-problem .paths { position: absolute; left: 50%; top: 12px; width: 1440px; height: 1000px; margin-left: -720px; pointer-events: none; }
.sv-925.sv-problem .paths circle, .sv-925.sv-problem .paths path { fill: none; stroke: rgba(252,252,252,.22); stroke-width: 1.5; stroke-dasharray: 6 6; }
.sv-925.sv-problem .paths circle { animation: sv-dash 1.6s linear infinite; }
@keyframes sv-dash { to { stroke-dashoffset: -12; } }
.sv-925.sv-problem .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 64px; }
.sv-925.sv-problem .cards li { box-sizing: border-box; display: flex; flex-direction: column; min-height: 440px; padding: 24px; border-radius: 14px; background: rgba(252,252,252,.05); }
.sv-925.sv-problem .cards li > div { transition: translate .35s cubic-bezier(.22,1,.36,1); }
.sv-925.sv-problem .cards .wide { grid-column: 1 / -1; min-height: 240px; }
.sv-925.sv-problem .cards .wide > div { max-width: 560px; }
.sv-925.sv-problem .number { margin-bottom: auto; font: 600 40px/1 "Doto", monospace; letter-spacing: 0; color: #e11438; }
.sv-925.sv-problem h3 { font: 500 24px/1.2 "Instrument Sans", sans-serif; letter-spacing: -.02em; }
.sv-925.sv-problem .cards div p { margin-top: 16px; }
@media (hover: hover) { .sv-925.sv-problem .cards li:hover > div { translate: 0 -8px; } }
@container (max-width: 1023px) { .sv-925.sv-problem .paths { display: none; } .sv-925.sv-problem .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 48px; } .sv-925.sv-problem .cards li, .sv-925.sv-problem .cards .wide { grid-column: auto; min-height: 320px; } }
@container (max-width: 600px) { .sv-925.sv-problem .cards { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 40px; } .sv-925.sv-problem .cards li, .sv-925.sv-problem .cards .wide { min-height: 0; } .sv-925.sv-problem .number { margin-bottom: 40px; } }
@media (prefers-reduced-motion: reduce) { .sv-925.sv-problem .paths circle { animation: none; } }
`

interface Props { kicker?: string; title?: string; cards?: string; style?: CSSProperties }

/**
 * Numbered problem cards over slowly moving dashed circles. The fourth card runs the full width.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceProblems({ kicker = "The problem", title, cards, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-problem" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <svg className="paths" viewBox="0 0 1440 1000" aria-hidden="true">
                <circle cx="1340" cy="258" r="420" /><circle cx="526" cy="428" r="190" /><circle cx="914" cy="428" r="190" /><circle cx="-120" cy="668" r="330" />
                <path d={PLANE} transform="translate(973 397)" />
            </svg>
            <div className="inner">
                <Head kicker={kicker} title={title} width={640} button="white" />
                <ol className="cards">
                    {rows(cards).map(([name, text], i) => (
                        <li key={i} className={i === 3 ? "wide" : ""} data-r="" style={{ "--i": i % 3 } as CSSProperties}>
                            <span className="number" aria-hidden="true">{String(i + 1).padStart(2, "0")}.</span>
                            <div><h3>{name}</h3><p>{text}</p></div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

addPropertyControls(ServiceProblems, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "The problem" },
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    cards: { type: ControlType.String, title: "Cards", displayTextArea: true, description: "One per line: Title | Text" },
})
