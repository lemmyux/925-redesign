import { useState, type CSSProperties, type ReactNode } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { Go, Head, rows, INDUSTRY_CSS, useReveal } from "./IndustryParts.tsx"

const ICONS = ["<g transform=\"translate(0.90 1.65)\"><path d=\"M0.60 0.59H15.60V11.09H6.60L2.85 14.09V11.09H0.60V0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g>", "<path d=\"M3 15l.8-3.4L12 3.4a1.8 1.8 0 0 1 2.6 2.6L6.4 14.2 3 15Z\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", "<g transform=\"translate(2.40 2.40)\"><path d=\"M0.59 6.59C0.59 2.84 3.59 0.59 6.59 0.59C8.84 0.59 11.1 2.09 11.85 3.59\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(10.65 1.65)\"><path d=\"M4.34 0.59V4.34H0.59\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(3.15 8.40)\"><path d=\"M11.85 0.59C11.85 4.34 8.85 6.59 5.85 6.59C3.60 6.59 1.35 5.09 0.60 3.59\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(2.40 11.40)\"><path d=\"M0.59 4.34V0.59H4.34\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g>", "<g transform=\"translate(0.90 0.90)\"><path d=\"M8.09 0.59C12.22 0.59 15.6 3.97 15.6 8.09C15.6 12.22 12.22 15.59 8.09 15.59C3.97 15.59 0.59 12.22 0.59 8.09C0.59 3.97 3.97 0.59 8.09 0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(8.40 4.65)\"><path d=\"M0.59 0.59V4.34L3.59 5.84\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g>", "<g transform=\"translate(1.65 1.65)\"><path d=\"M0.59 0.59H5.84V5.84H0.59V0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(9.90 1.65)\"><path d=\"M0.59 0.59H5.84V5.84H0.59V0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(1.65 9.90)\"><path d=\"M0.59 0.59H5.84V5.84H0.59V0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g><g transform=\"translate(9.90 9.90)\"><path d=\"M0.59 0.59H5.84V5.84H0.59V0.59Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"></path></g>"]
// Colour and height of the light band on each closed card.
const BANDS = [["#8c8080", 78], ["#80808c", 64], ["#80808c", 30], ["#9e9ea8", 55], ["#8c1f33", 70]]

const CSS = `
.sv-925.sv-cases { overflow: hidden; }
.sv-925.sv-cases .wave { position: absolute; left: -4%; bottom: 0; width: 108%; height: 380px; object-fit: cover; filter: brightness(.65); animation: sv-wave 14s ease-in-out infinite alternate; }
@keyframes sv-wave { from { transform: translateX(-2.5%); } to { transform: translateX(2.5%) scaleY(1.12); } }
.sv-925.sv-cases .cards { display: flex; gap: 12px; height: 440px; margin-top: 64px; }
.sv-925.sv-cases .card { position: relative; flex: 0 0 143px; min-width: 0; overflow: hidden; border-radius: 14px; background: linear-gradient(180deg, #121214, #141417 calc(var(--at) - 18%), var(--band) var(--at), #0f0f12 calc(var(--at) + 18%), #0d0d0f); transition: flex-grow .6s cubic-bezier(.22,1,.36,1), flex-basis .6s cubic-bezier(.22,1,.36,1), filter .25s ease; }
.sv-925.sv-cases .card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(138deg, #333338, #1f1f21 50%, #524d4f); opacity: 0; transition: opacity .5s ease; }
.sv-925.sv-cases .is-open { flex: 1 1 143px; }
.sv-925.sv-cases .is-open::before { opacity: 1; }
.sv-925.sv-cases h3 { position: absolute; inset: 0; font: 600 14px/17px "Instrument Sans", sans-serif; letter-spacing: -.01em; }
.sv-925.sv-cases button { all: unset; box-sizing: border-box; display: flex; align-items: flex-start; position: absolute; inset: 0; padding: 24px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.sv-925.sv-cases button span { writing-mode: vertical-rl; }
.sv-925.sv-cases .icon { position: absolute; left: 50%; bottom: 24px; width: 18px; height: 18px; margin-left: -9px; pointer-events: none; transition: opacity .25s ease; }
.sv-925.sv-cases .is-open .icon { opacity: 0; }
.sv-925.sv-cases .body { position: absolute; left: 24px; bottom: 24px; width: 380px; max-width: calc(100% - 48px); opacity: 0; translate: 0 12px; pointer-events: none; transition: opacity .15s ease, translate .15s ease; }
.sv-925.sv-cases .card:not(.is-open) .body { width: 380px; max-width: none; }
.sv-925.sv-cases .is-open .body { opacity: 1; translate: 0 0; pointer-events: auto; transition: opacity .35s ease .15s, translate .45s cubic-bezier(.22,1,.36,1) .15s; }
.sv-925.sv-cases .card:not(.is-open) .body a { visibility: hidden; }
.sv-925.sv-cases .body p { font-size: 14px; line-height: 1.5; color: rgba(255,255,255,.75); }
.sv-925.sv-cases .body a { display: inline-flex; align-items: center; gap: 8px; margin-top: 16px; font-weight: 500; color: #fcfcfc; text-decoration: none; }
.sv-925.sv-cases .body a svg { width: 16px; height: 16px; transition: translate .25s ease; }
@media (hover: hover) { .sv-925.sv-cases .card:not(.is-open):hover { filter: brightness(1.25); } .sv-925.sv-cases .body a:hover svg { translate: 3px -3px; } }
.sv-925.sv-cases button:focus-visible { outline-offset: -3px; border-radius: 14px; }
@container (min-width: 1024px) { .sv-925.sv-cases .inner { padding-bottom: 240px; } }
@container (max-width: 1023px) {
  .sv-925.sv-cases .wave { opacity: .6; }
  .sv-925.sv-cases .cards { flex-direction: column; height: auto; margin-top: 48px; }
  .sv-925.sv-cases .card, .sv-925.sv-cases .is-open { display: grid; grid-template-rows: auto 0fr; flex: none; background: #171819; transition: grid-template-rows .45s cubic-bezier(.22,1,.36,1); }
  .sv-925.sv-cases .is-open { grid-template-rows: auto 1fr; }
  .sv-925.sv-cases h3, .sv-925.sv-cases button { position: relative; inset: auto; }
  .sv-925.sv-cases h3 { font-size: 16px; line-height: 24px; }
  .sv-925.sv-cases button { display: block; width: 100%; padding: 20px 56px 20px 20px; }
  .sv-925.sv-cases button span { writing-mode: horizontal-tb; }
  .sv-925.sv-cases .icon { left: auto; right: 20px; top: 23px; bottom: auto; }
  .sv-925.sv-cases .body, .sv-925.sv-cases .card:not(.is-open) .body { position: relative; left: auto; bottom: auto; min-height: 0; width: auto; max-width: none; overflow: hidden; padding: 0 20px; }
  .sv-925.sv-cases .body a { margin-bottom: 20px; }
}
@container (max-width: 600px) { .sv-925.sv-cases .cards { margin-top: 40px; } }
@media (prefers-reduced-motion: reduce) { .sv-925.sv-cases .wave { animation: none; } .sv-925.sv-cases .card, .sv-925.sv-cases .body { transition: none !important; } }
`

/** Opens the page given in the card, or scrolls to the projects section. */
function CardLink({ page, children }: { page?: string; children: ReactNode }) {
    return page ? <Link href={page}><a>{children}</a></Link> : <Go to="#work">{children}</Go>
}

interface Props { kicker?: string; title?: string; text?: string; items?: string; open?: number; linkLabel?: string; wave?: { src: string; alt?: string }; style?: CSSProperties }

/**
 * Tall cards that open sideways, one at a time. Every text stays in the page while closed.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryApproach({ kicker, title, text, items, open = 2, linkLabel = "See our work", wave, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const [active, setActive] = useState(open - 1)
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-cases" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            {wave?.src && <img className="wave" src={wave.src} alt="" loading="lazy" />}
            <div className="inner">
                <Head kicker={kicker || "Our approach"} title={title} text={text} />
                <div className="cards" data-r="">
                    {rows(items).map(([name, detail, label, page], i) => {
                        const [band, at] = BANDS[i % BANDS.length]
                        return (
                            <div key={i} className={i === active ? "card is-open" : "card"} style={{ "--band": band, "--at": `${at}%` } as CSSProperties}>
                                <h3><button type="button" aria-expanded={i === active} onClick={() => setActive(i)}><span>{name}</span></button></h3>
                                <svg className="icon" viewBox="0 0 18 18" fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[i % ICONS.length] }} />
                                <div className="body">
                                    <p>{detail}</p>
                                    <CardLink page={page}><svg viewBox="0 0 16 16" fill="none" stroke="#e11438" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.3 7.3 14.7 1.3 10 14.7 7.3 8.7 1.3 7.3ZM7.3 8.7 14.7 1.3" /></svg>{label || linkLabel}</CardLink>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryApproach, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Our approach" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    items: { type: ControlType.String, title: "Cards", displayTextArea: true, description: "One per line: Title | Text | Link text | Page address (the last two are optional)" },
    open: { type: ControlType.Number, title: "Open first", defaultValue: 2, min: 1, max: 5, step: 1, displayStepper: true },
    linkLabel: { type: ControlType.String, title: "Link", defaultValue: "See our work" },
    wave: { type: ControlType.ResponsiveImage, title: "Background" },
})
