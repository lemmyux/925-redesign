import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Go, rows, INDUSTRY_CSS, styled, useReveal } from "./IndustryParts.tsx"
import FaqList from "./FaqList.tsx"

const CSS = `
.sv-925.sv-faq .columns { display: flex; gap: 80px; }
.sv-925.sv-faq .left { flex: 0 0 420px; }
.sv-925.sv-faq .left span { font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: #ababab; }
.sv-925.sv-faq .left h2 { margin-top: 24px; }
.sv-925.sv-faq .left p { margin-top: 24px; color: #ababab; }
.sv-925.sv-faq .left .button { margin-top: 32px; }
.sv-925.sv-faq .list { flex: 1; min-width: 0; }
@container (max-width: 1023px) { .sv-925.sv-faq .columns { flex-direction: column; gap: 40px; } .sv-925.sv-faq .left { flex: none; } }
`

interface Props { title?: string; text?: string; questions?: string; button?: string; style?: CSSProperties }

/**
 * Questions and answers for one industry, with FAQ markup that search engines and AI assistants read.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryFaq({ title, text, questions, button = "Book a session", style }: Props) {
    const ref = useReveal<HTMLElement>()
    const items = rows(questions).map(([question, answer]) => ({ question, answer }))
    const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }
    if (!title) return null
    return (
        <section ref={ref} id="faq" className="sv-925 sv-faq" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            {items.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
            <div className="inner columns">
                <div className="left" data-r=""><span>FAQ</span><h2>{styled(title)}</h2><p>{text}</p><Go to="#book-call" className="button red">{button}</Go></div>
                <div className="list" data-r="" style={{ "--i": 1 } as CSSProperties}><FaqList questions={items} open={1} /></div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryFaq, {
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    questions: { type: ControlType.String, title: "Questions", displayTextArea: true, description: "One per line: Question | Answer" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
})
