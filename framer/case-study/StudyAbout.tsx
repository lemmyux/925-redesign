import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { useReveal } from "./CaseParts.tsx"
import { rows, STUDY_CSS, styled } from "./StudyParts.tsx"

const CSS = `
.st-925.st-about .columns { display: flex; gap: 80px; }
.st-925.st-about .left { flex: 0 0 420px; }
.st-925.st-about .left .chip { margin-top: 24px; }
.st-925.st-about .right { flex: 1; min-width: 0; font-size: 18px; line-height: 1.6; color: #ababab; }
.st-925.st-about .right p + p { margin-top: 20px; }
.st-925.st-about .numbers { display: grid; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; margin-top: 64px; padding: 40px 0; border: solid #39393b; border-width: 1px 0; text-align: center; }
.st-925.st-about .numbers .n { font-size: 96px; font-weight: 600; line-height: 1.2; color: #e11438; }
.st-925.st-about .numbers p:last-child { max-width: 240px; margin: 12px auto 0; font-size: 14px; letter-spacing: 0; color: #ababab; }
.st-925.st-about .outcome { margin-top: 100px; }
.st-925.st-about blockquote { max-width: 860px; margin: 64px auto 0; text-align: center; }
.st-925.st-about blockquote p { font: italic 400 40px/1.05 "Instrument Serif", serif; letter-spacing: -.03em; text-wrap: balance; }
.st-925.st-about blockquote footer { margin-top: 16px; color: #ababab; }
@container (max-width: 1023px) { .st-925.st-about .columns { flex-direction: column; gap: 32px; } .st-925.st-about .left { flex: none; } .st-925.st-about .numbers .n { font-size: 68px; } .st-925.st-about .outcome { margin-top: 88px; } }
@container (max-width: 600px) { .st-925.st-about .right { font-size: 16px; } .st-925.st-about .numbers { grid-auto-flow: row; gap: 32px; margin-top: 48px; } .st-925.st-about .outcome { margin-top: 72px; } .st-925.st-about blockquote { margin-top: 48px; } .st-925.st-about blockquote p { font-size: 30px; } }
`

interface Props { heading?: string; text?: string; badge?: string; numbers?: string; outcome?: string; outcomeText?: string; quote?: string; person?: string; role?: string; style?: CSSProperties }

/**
 * About the project, its numbers, the outcome and the client's words.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function StudyAbout({ heading = "About the project", text, badge, numbers, outcome, outcomeText, quote, person, role, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!text) return null
    const [first, ...rest] = rows(text)
    const own = first?.[0]?.startsWith("# ") ? first[0].slice(2) : undefined
    const facts = rows(numbers)
    const words = (quote || "").trim().replace(/^["“”]+|["“”]+$/g, "")
    return (
        <section ref={ref} className="cs-925 st-925 st-about" style={style}>
            <style dangerouslySetInnerHTML={{ __html: STUDY_CSS + CSS }} />
            <div className="inner">
                <div className="columns">
                    <div className="left" data-r=""><span className="pill">{own ? "About the project" : "About"}</span><h2>{own || heading}</h2>{badge && <span className="chip">{badge}</span>}</div>
                    <div className="right" data-r="" style={{ "--i": 1 } as CSSProperties}>{(own ? rest : rows(text)).map(([line], i) => <p key={i}>{line}</p>)}</div>
                </div>
                {facts.length > 0 && <div className="numbers">{facts.map(([value, label], i) => <div key={i} data-r="" style={{ "--i": i } as CSSProperties}><p className="n">{value}</p><p>{label}</p></div>)}</div>}
                {outcome && <div className="outcome" data-r=""><span className="pill">The outcome</span><h2>{styled(outcome)}</h2><p className="lead">{outcomeText}</p></div>}
                {words && <blockquote data-r=""><p>“{words}”</p><footer className="small">{[person, role].filter(Boolean).join(", ")}</footer></blockquote>}
            </div>
        </section>
    )
}

addPropertyControls(StudyAbout, {
    heading: { type: ControlType.String, title: "Heading", defaultValue: "About the project" },
    text: { type: ControlType.String, title: "About", displayTextArea: true, description: "One paragraph per line. A first line starting with # replaces the heading" },
    badge: { type: ControlType.String, title: "Badge" },
    numbers: { type: ControlType.String, title: "Numbers", displayTextArea: true, description: "One per line: Number | Text" },
    outcome: { type: ControlType.String, title: "Outcome", description: "*italic*, **italic and red**" },
    outcomeText: { type: ControlType.String, title: "Outcome text", displayTextArea: true },
    quote: { type: ControlType.String, title: "Quote", displayTextArea: true },
    person: { type: ControlType.String, title: "Person" },
    role: { type: ControlType.String, title: "Role" },
})
