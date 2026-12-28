import { type CSSProperties, type ReactNode } from "react"
import { addPropertyControls, ControlType } from "framer"
import { two, useReveal } from "./CaseParts.tsx"
import { captionOf, Figure, rows, STUDY_CSS, styled, type Picture } from "./StudyParts.tsx"

const CSS = `
.st-925.st-feature .media { display: grid; gap: 64px; margin-top: 64px; }
.st-925.st-feature .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.st-925.st-feature .points { display: grid; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; gap: 24px; margin: 0; padding: 0; list-style: none; }
.st-925.st-feature .points li { box-sizing: border-box; padding: 40px 32px; border: 1px solid #39393b; border-radius: 14px; background: #111; text-align: center; }
.st-925.st-feature .points .n { display: block; font-size: 40px; font-weight: 600; line-height: 48px; color: #e11438; }
.st-925.st-feature .points p { margin-top: 16px; font-size: 24px; font-weight: 500; line-height: 1.2; text-wrap: balance; }
@container (max-width: 1023px) { .st-925.st-feature .media { gap: 40px; margin-top: 48px; } .st-925.st-feature .points { gap: 16px; } .st-925.st-feature .points li { padding: 32px 20px; } .st-925.st-feature .points p { font-size: 20px; } }
@container (max-width: 600px) { .st-925.st-feature .media { gap: 32px; margin-top: 40px; } .st-925.st-feature .pair { grid-template-columns: minmax(0, 1fr); gap: 32px; } .st-925.st-feature .points { grid-auto-flow: row; } }
`

interface Props { feature?: number; features?: string; captions?: string; points?: string; picture1?: Picture; picture2?: Picture; picture3?: Picture; picture4?: Picture; style?: CSSProperties }

/**
 * One feature of the project: a title, a text and its pictures. Shows nothing when the project has no such feature.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function StudyFeature({ feature = 1, features, captions, points, picture1, picture2, picture3, picture4, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const [title, text, layout = "", label] = rows(features)[feature - 1] || []
    if (!title) return null
    const cards = rows(points).find(([id]) => Number(id) === feature)?.slice(1) || []
    const pictures = [picture1, picture2, picture3, picture4]
    const steps = layout.toLowerCase().split(",").map((step) => step.trim())
    const media: ReactNode[] = []
    for (let at = 0, step = 0; at < pictures.length; step++) {
        const pair = steps[step] === "pair"
        const group = pictures.slice(at, at + (pair ? 2 : 1))
        const figures = group.map((picture, i) => <Figure key={at + i} picture={picture} caption={captionOf(captions, `${feature}.${at + i + 1}`)} i={i} sizes={pair ? "(max-width: 600px) 100vw, (max-width: 1220px) 50vw, 562px" : undefined} />)
        if (group.some((picture) => picture?.src)) media.push(pair ? <div key={`pair-${at}`} className="pair">{figures}</div> : figures[0])
        at += group.length
    }
    return (
        <section ref={ref} className="cs-925 st-925 st-feature" style={style}>
            <style dangerouslySetInnerHTML={{ __html: STUDY_CSS + CSS }} />
            <div className="inner">
                <div data-r=""><span className="pill">{label || `Feature ${two(feature)}`}</span><h2>{styled(title)}</h2><p className="lead">{text}</p></div>
                <div className="media">
                    {cards.length > 0 && <ol className="points">{cards.map((card, i) => <li key={i} data-r="" style={{ "--i": i } as CSSProperties}><span className="n" aria-hidden="true">{two(i + 1)}</span><p>{card}</p></li>)}</ol>}
                    {media}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(StudyFeature, {
    feature: { type: ControlType.Number, title: "Feature", defaultValue: 1, min: 1, step: 1, displayStepper: true },
    features: { type: ControlType.String, title: "Features", displayTextArea: true, description: "One per line: Title | Text | full, pair | Label (optional)" },
    captions: { type: ControlType.String, title: "Captions", displayTextArea: true, description: "One per line: 2.1 | Text (feature 2, picture 1)" },
    points: { type: ControlType.String, title: "Cards", displayTextArea: true, description: "One per line: 6 | Card | Card | Card (feature 6)" },
    picture1: { type: ControlType.ResponsiveImage, title: "Picture 1" },
    picture2: { type: ControlType.ResponsiveImage, title: "Picture 2" },
    picture3: { type: ControlType.ResponsiveImage, title: "Picture 3" },
    picture4: { type: ControlType.ResponsiveImage, title: "Picture 4" },
})
