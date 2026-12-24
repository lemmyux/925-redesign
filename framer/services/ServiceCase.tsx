import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { Head, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

const CSS = `
.sv-925.sv-case .strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 64px; }
.sv-925.sv-case .cover { height: 300px; overflow: hidden; border-radius: 4px; background: #171819; }
.sv-925.sv-case .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale .8s cubic-bezier(.22,1,.36,1); }
@media (hover: hover) { .sv-925.sv-case .strip li:hover img { scale: 1.05; } }
.sv-925.sv-case .small { font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; }
.sv-925.sv-case .strip .small { margin-top: 16px; }
.sv-925.sv-case .foot { display: flex; justify-content: space-between; gap: 24px; margin-top: 64px; }
.sv-925.sv-case .foot span { display: block; }
.sv-925.sv-case .foot .muted { color: #ababab; }
.sv-925.sv-case .foot a { display: inline-flex; gap: 6px; height: fit-content; color: #fcfcfc; text-decoration: none; transition: color .2s ease; }
.sv-925.sv-case .foot a:hover { color: #e11438; }
.sv-925.sv-case .foot svg { width: 14px; height: 14px; }
@container (max-width: 1023px) { .sv-925.sv-case .strip { margin-top: 48px; } .sv-925.sv-case .cover { height: 220px; } .sv-925.sv-case .foot { margin-top: 40px; } }
@container (max-width: 600px) { .sv-925.sv-case .strip { grid-template-columns: minmax(0, 1fr); gap: 32px; margin-top: 40px; } .sv-925.sv-case .cover { height: 280px; } .sv-925.sv-case .foot { flex-wrap: wrap; } }
`

type Picture = { src: string; srcSet?: string; alt?: string }
interface Props { kicker?: string; title?: string; text?: string; picture1?: Picture; picture2?: Picture; picture3?: Picture; captions?: string; project?: string; work?: string; link?: string; linkLabel?: string; style?: CSSProperties }

/**
 * A case study in short: story, three project pictures and a link to the full case study.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceCase({ kicker = "Case study", title, text, picture1, picture2, picture3, captions, project, work, link, linkLabel = "Read the case study", style }: Props) {
    const ref = useReveal<HTMLElement>()
    const lines = rows(captions)
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-case" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} />
                <ul className="strip">
                    {[picture1, picture2, picture3].map((picture, i) => picture?.src && (
                        <li key={i} data-r="" style={{ "--i": i } as CSSProperties}>
                            <div className="cover"><img src={picture.src} srcSet={picture.srcSet} sizes="(max-width: 600px) 100vw, 380px" alt={picture.alt || lines[i]?.[0] || ""} loading="lazy" /></div>
                            <p className="small">{lines[i]?.[0]}<br />{lines[i]?.[1]}</p>
                        </li>
                    ))}
                </ul>
                <div className="foot small" data-r="">
                    <div>{rows(project)[0]?.map((line) => <span key={line}>{line}</span>)}</div>
                    <div className="muted">{(work || "").split(",").map((item) => <span key={item}>{item.trim()}</span>)}</div>
                    {link && <Link href={link}><a>{linkLabel || "Read the case study"}<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h8v8M3 11l8-8" /></svg></a></Link>}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(ServiceCase, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Case study" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    picture1: { type: ControlType.ResponsiveImage, title: "Picture 1" },
    picture2: { type: ControlType.ResponsiveImage, title: "Picture 2" },
    picture3: { type: ControlType.ResponsiveImage, title: "Picture 3" },
    captions: { type: ControlType.String, title: "Captions", displayTextArea: true, description: "One per line: Project | Work" },
    project: { type: ControlType.String, title: "Project", description: "Name | Line below it" },
    work: { type: ControlType.String, title: "Work", description: "Separate with commas" },
    link: { type: ControlType.Link, title: "Link" },
    linkLabel: { type: ControlType.String, title: "Link text", defaultValue: "Read the case study" },
})
