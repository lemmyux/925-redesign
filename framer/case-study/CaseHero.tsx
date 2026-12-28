import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { arrow, CASE_CSS, totalOf, two, useCases, useReveal } from "./CaseParts.tsx"

const CSS = `
.cs-hero .kicker { color: #e11438; }
.cs-hero .title { display: flex; align-items: flex-start; gap: 24px; margin-top: 24px; }
.cs-hero h1 { font: 400 120px/1 "Instrument Serif", serif; letter-spacing: -.04em; white-space: nowrap; }
.cs-hero h1 em { font-style: italic; color: #e11438; }
.cs-hero .count { font-size: 40px; line-height: 1.2; color: #e11438; }
.cs-hero .row { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-top: 24px; }
.cs-hero .intro { max-width: 560px; font-size: 20px; }
@container (max-width: 1023px) { .cs-hero h1 { font-size: 96px; } .cs-hero .count { font-size: 32px; } }
@container (max-width: 600px) {
  .cs-hero .title { gap: 12px; margin-top: 16px; }
  .cs-hero h1 { font-size: clamp(56px, 19cqw, 76px); }
  .cs-hero .count { font-size: 24px; }
  .cs-hero .row { flex-direction: column; align-items: flex-start; }
  .cs-hero .intro { font-size: 18px; }
}
`

interface Props { kicker?: string; title?: string; titleRed?: string; total?: number; intro?: string; button?: string; link?: string; style?: CSSProperties }

/**
 * Top of the case study page.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function CaseHero({ kicker = "Case studies", title = "All our", titleRed = "work", total = 16, intro, button = "Book a session", link, style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const count = totalOf(useCases(), total)
    const label = <a className="button">{button}{arrow}</a>
    return (
        <div ref={ref} className="cs-925 cs-hero" style={style}>
            <style dangerouslySetInnerHTML={{ __html: CASE_CSS + CSS }} />
            <p className="small kicker" data-r="">{kicker}</p>
            <div className="title" data-r="" style={{ "--i": 1 } as CSSProperties}>
                <h1>{title} <em>{titleRed}</em></h1>
                <span className="n count" aria-label={`${count} projects`}>({two(count)})</span>
            </div>
            <div className="row" data-r="" style={{ "--i": 2 } as CSSProperties}>
                <p className="intro">{intro}</p>
                {link ? <Link href={link}>{label}</Link> : label}
            </div>
        </div>
    )
}

addPropertyControls(CaseHero, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Case studies" },
    title: { type: ControlType.String, title: "Title", defaultValue: "All our" },
    titleRed: { type: ControlType.String, title: "Red part", defaultValue: "work" },
    total: { type: ControlType.Number, title: "Projects", defaultValue: 16, step: 1, displayStepper: true, description: "Used until the page has counted the CMS projects." },
    intro: { type: ControlType.String, title: "Intro", displayTextArea: true },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
    link: { type: ControlType.Link, title: "Button link" },
})
