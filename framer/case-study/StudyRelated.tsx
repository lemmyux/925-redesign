import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { useReveal, type Project } from "./CaseParts.tsx"
import { STUDY_CSS, styled } from "./StudyParts.tsx"

const CSS = `
.st-925.st-related .inner { padding-bottom: 100px; }
.st-925.st-related .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
.st-925.st-related .head h2 { max-width: 756px; }
.st-925.st-related .head > p { flex: 0 0 360px; line-height: 1.6; }
.st-925.st-related ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: 64px 0 0; padding: 0; list-style: none; }
.st-925.st-related .cover { height: 300px; overflow: hidden; border-radius: 4px; background: #171819; }
.st-925.st-related .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale .8s cubic-bezier(.22,1,.36,1); }
@media (hover: hover) { .st-925.st-related a:hover .cover img { scale: 1.05; } }
.st-925.st-related li a { display: block; }
.st-925.st-related h3 { margin-top: 16px; font: inherit; }
.st-925.st-related .foot { display: flex; justify-content: space-between; gap: 24px; margin-top: 64px; }
.st-925.st-related .foot span { display: block; }
.st-925.st-related .foot a { height: fit-content; transition: color .2s ease; }
.st-925.st-related .foot a:hover { color: #e11438; }
@container (max-width: 1023px) { .st-925.st-related .head { flex-direction: column; align-items: flex-start; } .st-925.st-related .head > p { flex: none; max-width: 560px; } .st-925.st-related ul { margin-top: 48px; } .st-925.st-related .cover { height: 200px; } }
@container (max-width: 600px) { .st-925.st-related ul { grid-template-columns: minmax(0, 1fr); gap: 32px; margin-top: 40px; } .st-925.st-related .cover { height: 260px; } .st-925.st-related .foot { margin-top: 48px; } .st-925.st-related .inner { padding-bottom: 72px; } }
`

interface Props { name?: string; related?: string; title?: string; text?: string; projects?: Project[]; link?: string; style?: CSSProperties }

/**
 * Three other projects at the end of a case study.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function StudyRelated({ name, related, title, text, projects = [], link, style }: Props) {
    const ref = useReveal<HTMLElement>()
    const wanted = (related || "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean)
    const others = projects.filter((project) => project.name !== name)
    const chosen = wanted.map((item) => others.find((project) => project.name?.toLowerCase() === item)).filter((project): project is Project => !!project)
    const shown = [...chosen, ...others.filter((project) => !chosen.includes(project))].slice(0, 3)
    const all = <a className="small">All projects ↗</a>
    return (
        <section ref={ref} className="cs-925 st-925 st-related" style={style}>
            <style dangerouslySetInnerHTML={{ __html: STUDY_CSS + CSS }} />
            <div className="inner">
                <div className="head"><div data-r=""><span className="pill">Relevant work</span><h2>{styled(title)}</h2></div><p data-r="" style={{ "--i": 1 } as CSSProperties}>{text}</p></div>
                <ul>
                    {shown.map((project, i) => {
                        const card = <>
                            <div className="cover">{project.cover?.src && <img src={project.cover.src} srcSet={project.cover.srcSet} sizes="(max-width: 600px) 100vw, 380px" alt={project.about || project.cover.alt || `${project.name}, designed by 925Studios`} loading="lazy" decoding="async" />}</div>
                            <h3 className="small">{project.name}</h3><p className="small">{project.services}</p>
                        </>
                        return <li key={project.name} data-r="" style={{ "--i": i } as CSSProperties}>{project.link ? <Link href={project.link}><a>{card}</a></Link> : card}</li>
                    })}
                </ul>
                <div className="foot small" data-r="">
                    <div><span>925 Studios</span><span>Selected work</span></div>
                    <div className="muted"><span>App design</span><span>MVP design</span><span>Web design</span></div>
                    {link ? <Link href={link}>{all}</Link> : all}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(StudyRelated, {
    name: { type: ControlType.String, title: "This project" },
    related: { type: ControlType.String, title: "Show first", description: "Project names, separated with commas" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    projects: {
        type: ControlType.Array,
        title: "Projects",
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Name" },
                services: { type: ControlType.String, title: "Services" },
                cover: { type: ControlType.ResponsiveImage, title: "Picture" },
                about: { type: ControlType.String, title: "Alt text" },
                link: { type: ControlType.Link, title: "Link" },
            },
        },
    },
    link: { type: ControlType.Link, title: "All projects link" },
})
