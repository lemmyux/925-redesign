import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { Head, INDUSTRY_CSS, rows, useReveal } from "./IndustryParts.tsx"

const CSS = `
.sv-925.in-projects .strip { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: 16px; margin-top: 56px; }
.sv-925.in-projects .strip a { display: block; color: inherit; text-decoration: none; }
.sv-925.in-projects .cover { height: 300px; overflow: hidden; border-radius: 4px; background: #171819; }
.sv-925.in-projects .strip.two .cover { height: auto; aspect-ratio: 3 / 2; }
.sv-925.in-projects .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale .8s cubic-bezier(.22,1,.36,1); }
@media (hover: hover) { .sv-925.in-projects .strip li:hover img { scale: 1.05; } }
.sv-925.in-projects .small, .sv-925.in-projects h3 { font: 500 12px/16px "Instrument Sans", sans-serif; letter-spacing: .04em; text-transform: uppercase; }
.sv-925.in-projects h3 { margin-top: 16px; }
.sv-925.in-projects .foot { display: flex; justify-content: space-between; gap: 24px; margin-top: 64px; }
.sv-925.in-projects .foot span { display: block; }
.sv-925.in-projects .foot .muted { color: #ababab; }
.sv-925.in-projects .foot a { display: inline-flex; gap: 6px; height: fit-content; color: #fcfcfc; text-decoration: none; transition: color .2s ease; }
.sv-925.in-projects .foot a:hover { color: #e11438; }
.sv-925.in-projects .foot svg { width: 14px; height: 14px; }
@container (max-width: 1023px) { .sv-925.in-projects .strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; margin-top: 48px; } .sv-925.in-projects .strip.three { grid-template-columns: repeat(3, minmax(0, 1fr)); } .sv-925.in-projects .strip.three .cover { height: 200px; } .sv-925.in-projects .foot { margin-top: 40px; } }
@container (max-width: 600px) { .sv-925.in-projects .strip, .sv-925.in-projects .strip.three { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } .sv-925.in-projects .strip.three .cover { height: 300px; } .sv-925.in-projects .foot { flex-wrap: wrap; } }
`

type Picture = { src: string; srcSet?: string; alt?: string }
interface Props { kicker?: string; title?: string; text?: string; projects?: string; picture1?: Picture; picture2?: Picture; picture3?: Picture; picture4?: Picture; work?: string; link?: string; style?: CSSProperties }

/**
 * Two to four projects from one industry side by side, with a link to all the work.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryProjects({ kicker, title, text, projects, picture1, picture2, picture3, picture4, work = "App design, MVP design, Web design", link, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const list = rows(projects)
    const pictures = [picture1, picture2, picture3, picture4]
    if (!title) return null
    return (
        <section ref={ref} id="work" className="sv-925 in-projects" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} />
                <ul className={list.length === 2 ? "strip two" : list.length === 3 ? "strip three" : "strip"} style={{ "--cols": Math.min(4, list.length) } as CSSProperties}>
                    {list.map(([name, type, alt, page], i) => {
                        const picture = pictures[i]
                        const card = (
                            <>
                                <div className="cover">{picture?.src && <img src={picture.src} srcSet={picture.srcSet} sizes={`(max-width: 600px) 100vw, (max-width: 1023px) 50vw, ${list.length === 2 ? 720 : 380}px`} alt={alt || picture.alt || name} loading="lazy" />}</div>
                                <h3>{name}</h3>
                                <p className="small">{type}</p>
                            </>
                        )
                        return <li key={i} data-r="" style={{ "--i": i } as CSSProperties}>{page ? <Link href={page}><a>{card}</a></Link> : card}</li>
                    })}
                </ul>
                <div className="foot small" data-r="">
                    <div><span>925 Studios</span><span>Selected work</span></div>
                    <div className="muted">{work.split(",").map((item) => <span key={item}>{item.trim()}</span>)}</div>
                    {link && <Link href={link}><a>({String(list.length).padStart(2, "0")}) Projects<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h8v8M3 11l8-8" /></svg></a></Link>}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryProjects, {
    kicker: { type: ControlType.String, title: "Label" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    projects: { type: ControlType.String, title: "Projects", displayTextArea: true, description: "One per line: Project | Work | Picture description | Page address (optional)" },
    picture1: { type: ControlType.ResponsiveImage, title: "Picture 1" },
    picture2: { type: ControlType.ResponsiveImage, title: "Picture 2" },
    picture3: { type: ControlType.ResponsiveImage, title: "Picture 3" },
    picture4: { type: ControlType.ResponsiveImage, title: "Picture 4" },
    work: { type: ControlType.String, title: "Work", defaultValue: "App design, MVP design, Web design", description: "Separate with commas" },
    link: { type: ControlType.Link, title: "All projects" },
})
