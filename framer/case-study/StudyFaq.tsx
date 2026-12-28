import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { useReveal } from "./CaseParts.tsx"
import { rows, STUDY_CSS, styled } from "./StudyParts.tsx"
import FaqList from "./FaqList.tsx"

const CSS = `
.st-925.st-faq .columns { display: flex; gap: 80px; }
.st-925.st-faq .left { flex: 0 0 420px; }
.st-925.st-faq .left :is(h2, p + p) { margin-top: 24px; }
.st-925.st-faq .left p { color: #ababab; }
.st-925.st-faq .list { flex: 1; min-width: 0; }
@container (max-width: 1023px) { .st-925.st-faq .columns { flex-direction: column; gap: 40px; } .st-925.st-faq .left { flex: none; } }
`

interface Props { title?: string; name?: string; questions?: string; style?: CSSProperties }

/**
 * Questions and answers about one project, with FAQ markup that search engines and AI assistants read.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function StudyFaq({ title = "Frequently asked **questions**", name, questions, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const items = rows(questions).map(([question, answer]) => ({ question, answer }))
    if (!items.length) return null
    const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }
    return (
        <section ref={ref} id="faq" className="cs-925 st-925 st-faq" style={style}>
            <style dangerouslySetInnerHTML={{ __html: STUDY_CSS + CSS }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
            <div className="inner columns">
                <div className="left" data-r=""><p className="small">FAQs</p><h2>{styled(title)}</h2><p style={{ marginTop: 24 }}>Quick answers about the {name} project.</p></div>
                <div className="list" data-r="" style={{ "--i": 1 } as CSSProperties}><FaqList questions={items} open={1} /></div>
            </div>
        </section>
    )
}

addPropertyControls(StudyFaq, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Frequently asked **questions**", description: "*italic*, **italic and red**" },
    name: { type: ControlType.String, title: "Project" },
    questions: { type: ControlType.String, title: "Questions", displayTextArea: true, description: "One per line: Question | Answer" },
})
