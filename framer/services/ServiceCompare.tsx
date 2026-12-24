import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Go, Head, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

const SHAPES = [
    "M356 0H538C544.365 0 550.47 2.52856 554.971 7.02944C559.471 11.5303 562 17.6348 562 24V440C562 446.365 559.471 452.47 554.971 456.971C550.47 461.471 544.365 464 538 464H376C369.635 464 363.53 466.529 359.029 471.029C354.529 475.53 352 481.635 352 488V516C352 522.365 349.471 528.47 344.971 532.971C340.47 537.471 334.365 540 328 540H24C17.6348 540 11.5303 537.471 7.02944 532.971C2.52856 528.47 0 522.365 0 516L0 108C0 101.635 2.52856 95.5303 7.02944 91.0294C11.5303 86.5286 17.6348 84 24 84H308C314.365 84 320.47 81.4714 324.971 76.9706C329.471 72.4697 332 66.3652 332 60V24C332 17.6348 334.529 11.5303 339.029 7.02944C343.53 2.52856 349.635 0 356 0Z",
    "M348 0H538C544.365 0 550.47 2.52856 554.971 7.02944C559.471 11.5303 562 17.6348 562 24V440C562 446.365 559.471 452.47 554.971 456.971C550.47 461.471 544.365 464 538 464H403C396.635 464 390.53 466.529 386.029 471.029C381.529 475.53 379 481.635 379 488V516C379 522.365 376.471 528.47 371.971 532.971C367.47 537.471 361.365 540 355 540H24C17.6348 540 11.5303 537.471 7.02944 532.971C2.52856 528.47 0 522.365 0 516L0 108C0 101.635 2.52856 95.5303 7.02944 91.0294C11.5303 86.5286 17.6348 84 24 84H300C306.365 84 312.47 81.4714 316.971 76.9706C321.471 72.4697 324 66.3652 324 60V24C324 17.6348 326.529 11.5303 331.029 7.02944C335.53 2.52856 341.635 0 348 0Z",
]

const CSS = `
.sv-925.sv-compare .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 64px; }
.sv-925.sv-compare .card { position: relative; display: flex; flex-direction: column; min-height: 540px; }
.sv-925.sv-compare .shape { position: absolute; inset: 0; width: 100%; height: 100%; }
.sv-925.sv-compare .name { position: relative; display: flex; align-items: center; gap: 14px; height: 70px; font: 400 52px/1 "Instrument Serif", serif; letter-spacing: -.03em; white-space: nowrap; }
.sv-925.sv-compare .name span { padding: 6px 22px 9px; border: 1.5px solid #fcfcfc; border-radius: 999px; font-size: 44px; line-height: 1; }
.sv-925.sv-compare .mark { position: absolute; right: 18px; bottom: 82px; font: 700 130px/1 "Doto", monospace; letter-spacing: 0; color: rgba(252,252,252,.14); }
.sv-925.sv-compare .plain .mark { color: rgba(252,252,252,.06); }
.sv-925.sv-compare ul { position: relative; display: grid; gap: 18px; max-width: 454px; margin: 50px 32px 132px; font-size: 17px; line-height: 1.22; }
.sv-925.sv-compare li { position: relative; padding-left: 34px; }
.sv-925.sv-compare li::before { content: ""; position: absolute; left: 7px; top: 8px; width: 6px; height: 6px; border-radius: 50%; background: #fcfcfc; }
.sv-925.sv-compare .cta { position: absolute; right: 0; bottom: 0; display: flex; align-items: center; gap: 16px; box-sizing: border-box; height: 56px; padding: 6px 6px 6px 22px; border-radius: 999px; font-weight: 500; line-height: 1; white-space: nowrap; text-decoration: none; background: #fcfcfc; color: #e11438; transition: translate .25s ease; }
.sv-925.sv-compare .plain .cta { background: #e11438; color: #fcfcfc; }
.sv-925.sv-compare .cta svg { box-sizing: border-box; width: 44px; height: 44px; padding: 13px; border: 1.5px solid; border-radius: 50%; transition: rotate .35s cubic-bezier(.22,1,.36,1); }
@media (hover: hover) { .sv-925.sv-compare .cta:hover { translate: 0 -2px; } .sv-925.sv-compare .cta:hover svg { rotate: 45deg; } }
@container (max-width: 1160px) {
  .sv-925.sv-compare .shape, .sv-925.sv-compare .mark { display: none; }
  .sv-925.sv-compare .card { min-height: 0; padding: 24px; border-radius: 24px; background: #e11438; }
  .sv-925.sv-compare .card.plain { background: #171819; }
  .sv-925.sv-compare .name { height: auto; font-size: 38px; gap: 10px; }
  .sv-925.sv-compare .name span { padding: 4px 16px 7px; font-size: 32px; }
  .sv-925.sv-compare ul { flex: 1; align-content: start; margin: 32px 0; font-size: 16px; line-height: 1.4; }
  .sv-925.sv-compare li { padding-left: 22px; }
  .sv-925.sv-compare li::before { left: 2px; }
  .sv-925.sv-compare .cta { position: relative; align-self: flex-start; }
}
@container (max-width: 600px) { .sv-925.sv-compare .cards { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } }
`

interface Props { kicker?: string; title?: string; ourName?: string; ourPoints?: string; theirName?: string; theirPoints?: string; button?: string; style?: CSSProperties }

/**
 * Two notched cards side by side: what we build against what the visitor has today.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceCompare({ kicker = "Comparison", title, ourName, ourPoints, theirName, theirPoints, button = "Book a session", style }: Props) {
    const ref = useReveal<HTMLElement>()
    const cards = [{ name: rows(ourName)[0] || [], points: rows(ourPoints) }, { name: rows(theirName)[0] || [], points: rows(theirPoints) }]
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-compare" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} />
                <div className="cards">
                    {cards.map(({ name, points }, i) => (
                        <div key={i} className={i ? "card plain" : "card"} data-r="" style={{ "--i": i } as CSSProperties}>
                            <svg className="shape" viewBox="0 0 562 540" preserveAspectRatio="none" aria-hidden="true"><path d={SHAPES[i]} fill={i ? "#131314" : "#e11438"} stroke={i ? "rgba(252,252,252,.08)" : "none"} /></svg>
                            <span className="mark" aria-hidden="true">925</span>
                            <h3 className="name">{name[0]} {name[1] && <span>{name[1]}</span>}</h3>
                            <ul>{points.map(([point], n) => <li key={n}>{point}</li>)}</ul>
                            <Go to="#book-call" className="cta">{button}<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h10v10M4 14 14 4" /></svg></Go>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(ServiceCompare, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Comparison" },
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    ourName: { type: ControlType.String, title: "Our card", description: "Word | word in the pill" },
    ourPoints: { type: ControlType.String, title: "Our points", displayTextArea: true, description: "One per line" },
    theirName: { type: ControlType.String, title: "Other card", description: "Word | word in the pill" },
    theirPoints: { type: ControlType.String, title: "Other points", displayTextArea: true, description: "One per line" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
})
