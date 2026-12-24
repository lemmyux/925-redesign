import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, INDUSTRY_CSS, rows, useReveal } from "./IndustryParts.tsx"
import ProcessTimeline from "./ProcessTimeline.tsx"

interface Props { kicker?: string; title?: string; text?: string; steps?: string; style?: CSSProperties }

/**
 * The design process as a climbing timeline.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryProcess({ kicker, title, text, steps, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    return (
        <section ref={ref} className="sv-925" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} width={720} />
                <div style={{ marginTop: 64 }}><ProcessTimeline steps={rows(steps).map(([name, detail]) => ({ title: name, detail }))} owl /></div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryProcess, {
    kicker: { type: ControlType.String, title: "Label" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    steps: { type: ControlType.String, title: "Steps", displayTextArea: true, description: "One per line: Step | When" },
})
