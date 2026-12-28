import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { useReveal } from "./CaseParts.tsx"
import { captionOf, Figure, rows, STUDY_CSS, styled, type Picture } from "./StudyParts.tsx"

const CSS = `
.st-925.st-hero .inner { padding-top: 140px; }
.st-925.st-hero .top { display: flex; flex-direction: column; align-items: center; text-align: center; }
.st-925.st-hero .back { color: #ababab; transition: color .2s ease; }
.st-925.st-hero .back:hover { color: #fcfcfc; }
.st-925.st-hero .kicker { display: flex; align-items: center; gap: 8px; margin-top: 32px; }
.st-925.st-hero .kicker .n { color: #e11438; }
.st-925.st-hero h1 { max-width: 1140px; margin-top: 32px; font: 400 80px/1 "Instrument Serif", serif; letter-spacing: -.03em; text-wrap: balance; }
.st-925.st-hero .intro { max-width: 640px; margin-top: 32px; line-height: 1.6; color: #ababab; }
.st-925.st-hero .button { margin-top: 32px; }
.st-925.st-hero .tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 32px; }
.st-925.st-hero .facts { display: grid; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; margin: 64px 0; padding: 32px 0; border: solid #39393b; border-width: 1px 0; text-align: center; }
.st-925.st-hero .facts div { padding: 0 8px; }
.st-925.st-hero .facts dt { color: #ababab; }
.st-925.st-hero .facts dd { margin: 8px 0 0; line-height: 1.6; text-wrap: balance; }
@container (max-width: 1023px) { .st-925.st-hero h1 { font-size: 60px; } .st-925.st-hero .facts { grid-auto-flow: row; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 0; margin: 48px 0; } .st-925.st-hero .facts div:last-child:nth-child(odd) { grid-column: 1 / -1; } }
@container (max-width: 600px) { .st-925.st-hero .inner { padding-top: 112px; } .st-925.st-hero h1 { font-size: 42px; margin-top: 24px; } .st-925.st-hero .intro, .st-925.st-hero .button, .st-925.st-hero .tags { margin-top: 24px; } }
`

interface Props { number?: string; name?: string; title?: string; text?: string; tags?: string; facts?: string; cover?: Picture; captions?: string; button?: string; link?: string; back?: string; style?: CSSProperties }

/**
 * Top of a case study: title, summary, project facts and the first picture.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function StudyHero({ number, name, title, text, tags, facts, cover, captions, button = "Book a session", link, back, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    const label = <a className="button">{button}</a>
    const all = <a className="small back">← All work</a>
    return (
        <section ref={ref} className="cs-925 st-925 st-hero" style={style}>
            <style dangerouslySetInnerHTML={{ __html: STUDY_CSS + CSS }} />
            <div className="inner">
                <div className="top">
                    {back ? <Link href={back}>{all}</Link> : all}
                    <p className="small kicker" data-r="">{number && <span className="n">({number})</span>}{["Case study", (name || "").length <= 40 && name].filter(Boolean).join(" · ")}</p>
                    <h1 data-r="" style={{ "--i": 1 } as CSSProperties}>{styled(title)}</h1>
                    <p className="intro" data-r="" style={{ "--i": 2 } as CSSProperties}>{text}</p>
                    <div data-r="" style={{ "--i": 3 } as CSSProperties}>{link ? <Link href={link}>{label}</Link> : label}</div>
                    <div className="tags" data-r="" style={{ "--i": 4 } as CSSProperties}>{(tags || "").split(",").map((tag) => tag.trim()).filter(Boolean).map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
                </div>
                <dl className="facts" data-r="">{rows(facts).map(([term, value]) => <div key={term}><dt className="small">{term}</dt><dd>{value}</dd></div>)}</dl>
                <Figure picture={cover} caption={captionOf(captions, "cover")} first />
            </div>
        </section>
    )
}

addPropertyControls(StudyHero, {
    number: { type: ControlType.String, title: "Number" },
    name: { type: ControlType.String, title: "Project" },
    title: { type: ControlType.String, title: "Title", displayTextArea: true, description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    tags: { type: ControlType.String, title: "Tags", description: "Separate with commas" },
    facts: { type: ControlType.String, title: "Facts", displayTextArea: true, description: "One per line: Label | Text" },
    cover: { type: ControlType.ResponsiveImage, title: "Cover" },
    captions: { type: ControlType.String, title: "Captions", displayTextArea: true, description: "One per line: cover | Text, or 2.1 | Text" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
    link: { type: ControlType.Link, title: "Button link" },
    back: { type: ControlType.Link, title: "All work link" },
})
