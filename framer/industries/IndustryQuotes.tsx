import { useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { INDUSTRY_CSS, useReveal } from "./IndustryParts.tsx"

const CSS = `
.sv-925.in-quotes .rule { height: 1px; background: #39393b; }
.sv-925.in-quotes .bar { width: 100%; height: 2px; background: #ababab; transform: scaleX(.14); transform-origin: left; }
.sv-925.in-quotes[data-anim] .rule[data-on] .bar { animation: in-quotes-time 9s linear forwards; }
.sv-925.in-quotes[data-anim]:is(:hover, :focus-within) .bar { animation-play-state: paused !important; }
@keyframes in-quotes-time { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.sv-925.in-quotes .pill { margin-top: 24px; }
.sv-925.in-quotes .columns { display: flex; gap: 58px; margin-top: 64px; }
.sv-925.in-quotes .mark { flex: 0 0 88px; width: 88px; height: 66px; }
.sv-925.in-quotes .stack { flex: 1; min-width: 0; display: grid; }
.sv-925.in-quotes figure { grid-area: 1 / 1; display: flex; flex-direction: column; justify-content: space-between; margin: 0; opacity: 0; visibility: hidden; translate: 0 16px; transition: opacity .25s ease, translate .25s ease, visibility 0s .25s; }
.sv-925.in-quotes figure.is-on { opacity: 1; visibility: visible; translate: 0 0; transition: opacity .6s ease .2s, translate .7s cubic-bezier(.22,1,.36,1) .2s, visibility 0s .2s; }
.sv-925.in-quotes blockquote { margin: 0; font: 400 48px/1.1 "Instrument Serif", serif; letter-spacing: -.03em; }
.sv-925.in-quotes figcaption { display: flex; align-items: center; gap: 16px; min-height: 50px; margin-top: 48px; padding: 24px 120px 0 0; border-top: 1px solid #39393b; }
.sv-925.in-quotes figcaption img { width: 48px; height: 48px; border-radius: 4px; object-fit: cover; }
.sv-925.in-quotes strong { display: block; font-size: 24px; font-weight: 500; line-height: 1.2; letter-spacing: -.02em; }
.sv-925.in-quotes figcaption span { display: block; margin-top: 4px; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: #ababab; }
.sv-925.in-quotes .stack { position: relative; }
.sv-925.in-quotes .arrows { position: absolute; right: 0; bottom: 0; display: flex; gap: 8px; }
.sv-925.in-quotes button { display: grid; place-items: center; width: 50px; height: 50px; padding: 0; border: 1px solid #39393b; border-radius: 50%; background: none; color: #fcfcfc; cursor: pointer; transition: background .25s ease, color .25s ease, border-color .25s ease; }
.sv-925.in-quotes button:last-child { border-color: #e11438; background: #e11438; }
@media (hover: hover) { .sv-925.in-quotes button:hover { border-color: #fcfcfc; background: #fcfcfc; color: #e11438; } }
@container (max-width: 1023px) { .sv-925.in-quotes .columns { flex-direction: column; gap: 32px; margin-top: 48px; } .sv-925.in-quotes .mark { flex: none; width: 60px; height: 45px; } .sv-925.in-quotes blockquote { font-size: 40px; } }
@container (max-width: 600px) { .sv-925.in-quotes blockquote { font-size: 30px; line-height: 1.15; } .sv-925.in-quotes figcaption { margin-top: 32px; padding-bottom: 82px; padding-right: 0; } .sv-925.in-quotes .arrows { right: auto; left: 0; } .sv-925.in-quotes strong { font-size: 20px; } }
@media (prefers-reduced-motion: reduce) { .sv-925.in-quotes .bar { animation: none !important; } .sv-925.in-quotes figure { transition: none !important; } }
`

interface Quote { quote: string; name: string; role: string; photo?: { src: string; alt?: string } }
interface Props { show?: string; kicker?: string; quotes?: Quote[]; style?: CSSProperties }

/**
 * One large client quote at a time. It moves on by itself, waits while hovered, and has arrows.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryQuotes({ show, kicker = "Testimonials", quotes = [], style }: Props) {
    const ref = useReveal<HTMLElement>()
    const [active, setActive] = useState(0)
    if (!show || !quotes.length) return null
    const move = (by: number) => setActive((active + by + quotes.length) % quotes.length)
    return (
        <section ref={ref} className="sv-925 in-quotes" aria-label="Client testimonials" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <div className="rule" data-r="" aria-hidden="true"><div key={active} className="bar" onAnimationEnd={() => move(1)} /></div>
                <div data-r=""><span className="pill">{kicker}</span></div>
                <div className="columns" data-r="" style={{ "--i": 1 } as CSSProperties}>
                    <svg className="mark" viewBox="0 0 88 66" fill="#39393b" aria-hidden="true"><path d="M0 66V34C0 13 12 1 38 0v12c-11 1-17 7-17 16h17v38ZM50 66V34C50 13 62 1 88 0v12c-11 1-17 7-17 16h17v38Z" /></svg>
                    <div className="stack">
                        {quotes.map(({ quote, name, role, photo }, i) => (
                            <figure key={i} className={i === active ? "is-on" : ""} aria-hidden={i !== active}>
                                <blockquote>{quote}</blockquote>
                                <figcaption>{photo?.src && <img src={photo.src} alt={`Portrait of ${name}`} loading="lazy" />}<div><strong>{name}</strong><span>{role}</span></div></figcaption>
                            </figure>
                        ))}
                        <div className="arrows">
                            <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7M19 12H5" /></svg></button>
                            <button type="button" aria-label="Next testimonial" onClick={() => move(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg></button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryQuotes, {
    show: { type: ControlType.String, title: "Show if filled", description: "The section is hidden while this is empty" },
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Testimonials" },
    quotes: {
        type: ControlType.Array,
        title: "Quotes",
        control: {
            type: ControlType.Object,
            controls: {
                quote: { type: ControlType.String, title: "Quote", displayTextArea: true },
                name: { type: ControlType.String, title: "Name" },
                role: { type: ControlType.String, title: "Role" },
                photo: { type: ControlType.ResponsiveImage, title: "Photo" },
            },
        },
    },
})
