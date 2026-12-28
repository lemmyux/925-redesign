import { useEffect, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { CARD_CSS, Card, CASE_CSS, setCases, useReveal, type Project } from "./CaseParts.tsx"

const CSS = `
.cs-grid .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
@container (max-width: 1023px) { .cs-grid .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } }
@container (max-width: 600px) { .cs-grid .grid { grid-template-columns: minmax(0, 1fr); } }
`

/**
 * The first projects of the case study page.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function CaseGrid({ projects = [], style }: { projects?: Project[]; style?: CSSProperties }) {
    const ref = useReveal<HTMLDivElement>()
    const slugs = projects.map((p) => p.slug || "").join("|")
    useEffect(() => {
        const list = slugs.split("|")
        setCases({ featured: list.filter(Boolean), first: list.length, shown: 0 })
    }, [slugs])
    return (
        <div ref={ref} className="cs-925 cs-grid" style={style}>
            <style dangerouslySetInnerHTML={{ __html: CASE_CSS + CARD_CSS + CSS }} />
            <div className="grid">{projects.map((project, i) => <Card key={i} project={project} i={i % 3} />)}</div>
        </div>
    )
}

addPropertyControls(CaseGrid, {
    projects: {
        type: ControlType.Array,
        title: "Projects",
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Name" },
                text: { type: ControlType.String, title: "Text", displayTextArea: true },
                field: { type: ControlType.String, title: "Industry" },
                scope: { type: ControlType.String, title: "Work" },
                cover: { type: ControlType.ResponsiveImage, title: "Picture" },
                about: { type: ControlType.String, title: "Alt text" },
                link: { type: ControlType.Link, title: "Link" },
                slug: { type: ControlType.String, title: "CMS slug", description: "So the project is not listed again under Load more." },
            },
        },
    },
})
