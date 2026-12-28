import { useEffect, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { CARD_CSS, Card, CASE_CSS, isCanvas, useReveal } from "./CaseParts.tsx"

/** The canvas repeats this card for every CMS project, without "Load more". There, take them out so the page looks as it first opens. */
const CANVAS_CSS = `[data-cs-off] { display: none !important; }`

interface Props { name?: string; text?: string; intro?: string; industry?: string; year?: string; timeline?: string; cover?: { src: string; srcSet?: string; alt?: string }; slug?: string; index?: number; link?: string; style?: CSSProperties }

/**
 * One CMS project under "Load more".
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 364
 */
export default function CaseCard({ name, text, intro, industry, year, timeline, cover, slug, index = 0, link, style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const off = isCanvas()
    useEffect(() => {
        if (!off) return
        let cell: HTMLElement | null = ref.current
        while (cell && (cell.parentElement?.children.length ?? 0) < 5) cell = cell.parentElement
        cell?.setAttribute("data-cs-off", "")
        return () => cell?.removeAttribute("data-cs-off")
    }, [off])
    if (off) return <div ref={ref} style={{ height: 0, overflow: "hidden" }}><style dangerouslySetInnerHTML={{ __html: CANVAS_CSS }} /></div>
    const words = (text || intro || "").trim().replace(/^["“]+|["”]+$/g, "")
    return (
        <div ref={ref} className="cs-925 cs-card" data-slug={slug} style={{ ...style, height: "100%" }}>
            {index < 2 && <style dangerouslySetInnerHTML={{ __html: CASE_CSS + CARD_CSS }} />}
            <Card whole i={index % 3} project={{ name, text: words, field: [industry, year].filter(Boolean).join(" · "), scope: timeline, cover, link }} />
        </div>
    )
}

addPropertyControls(CaseCard, {
    name: { type: ControlType.String, title: "Name" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    intro: { type: ControlType.String, title: "Backup text", displayTextArea: true, description: "Used when the project has no summary." },
    industry: { type: ControlType.String, title: "Industry" },
    year: { type: ControlType.String, title: "Year" },
    timeline: { type: ControlType.String, title: "Timeline" },
    cover: { type: ControlType.ResponsiveImage, title: "Picture" },
    slug: { type: ControlType.String, title: "Slug" },
    index: { type: ControlType.Number, title: "Index", defaultValue: 0 },
    link: { type: ControlType.Link, title: "Link" },
})
