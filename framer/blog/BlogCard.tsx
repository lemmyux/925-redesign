import { useEffect, type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { BLOG_CSS, type Cover, coverFor, industriesOf, isCanvas, PER_PAGE, saveCover, shortDate, topicsOf, useBlog, useReveal } from "./BlogParts.tsx"

const CSS = `
.bl-card { padding-bottom: 64px; }
.bl-card article { position: relative; }
.bl-card .cover { position: relative; aspect-ratio: 558 / 392; border-radius: 4px; overflow: hidden; background: #171819; }
.bl-card .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale 1.2s cubic-bezier(.22,1,.36,1); }
.bl-card .open { position: absolute; top: 16px; right: 16px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 999px; background: #e11438; transition: scale .35s cubic-bezier(.22,1,.36,1); }
.bl-card .open svg { width: 17px; height: 17px; }
.bl-card .date { margin-top: 24px; }
.bl-card h3 { margin-top: 8px; font: 500 24px/1.2 "Instrument Sans", sans-serif; letter-spacing: -.02em; }
.bl-card h3 a { background: linear-gradient(#e11438, #e11438) 0 100% / 0 1px no-repeat; transition: background-size .35s ease; }
.bl-card h3[data-r] { translate: none !important; }
.bl-card h3 a::after { content: ""; position: absolute; inset: 0; z-index: 1; }
.bl-card .text { margin-top: 8px; font-size: 14px; line-height: 1.5; color: #ababab; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
.bl-card .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
@media (hover: hover) { .bl-card article:hover .cover img { scale: 1.04; } .bl-card article:hover .open { scale: 1.15; } .bl-card article:hover h3 a { background-size: 100% 1px; } }
@container (max-width: 480px) { .bl-card { padding-bottom: 48px; } .bl-card h3 { font-size: 22px; } }
`

/** Framer's canvas repeats this card for every article, without the paging. There, take the ones off the first page out of the grid so no blank space is left. */
const CANVAS_CSS = `[data-bl-off] { display: none !important; }`

interface Props { title?: string; text?: string; date?: string; slug?: string; index?: number; link?: string; covers?: Cover[]; style?: CSSProperties }

/**
 * One article in the blog list. Title, text, date and link come from the CMS.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 558
 */
export default function BlogCard({ title = "Article title", text, date, slug = "", index = 0, link, covers = [], style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const own = covers.findIndex((c) => c.article && c.article === slug)
    const usual = own >= 0 ? own : covers.length ? index % covers.length : 0
    const shown = useBlog((s) => coverFor(s, slug)) ?? usual
    const cover = covers[shown]
    const off = isCanvas() && index > 0 && (index < 2 || index > PER_PAGE + 1)
    useEffect(() => {
        if (!off) return
        let cell: HTMLElement | null = ref.current
        while (cell && (cell.parentElement?.children.length ?? 0) < 2 * PER_PAGE) cell = cell.parentElement
        cell?.setAttribute("data-bl-off", "")
        return () => cell?.removeAttribute("data-bl-off")
    }, [off])
    if (off) return <div ref={ref} style={{ height: 0, overflow: "hidden" }}><style dangerouslySetInnerHTML={{ __html: CANVAS_CSS }} /></div>
    const topics = topicsOf(title)
    const tags = [...new Set([...topics, ...industriesOf(title).filter((name) => !(name === "AI" && topics.includes("AI UX")))])].slice(0, 3)
    return (
        <div ref={ref} className="bl-925 bl-card" style={style}>
            {(index < 2 || (isCanvas() && index === 2)) && <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />}
            <article data-title={title} data-slug={slug} data-date={date} data-cover={usual} data-covers={covers.length} onClickCapture={() => saveCover(slug, shown)}>
                <div className="cover" data-r="">
                    {cover?.image?.src && <img src={cover.image.src} srcSet={cover.image.srcSet} sizes="(max-width: 809px) 100vw, 560px" alt={cover.about || cover.image.alt || ""} loading="lazy" decoding="async" />}
                    <span className="open"><svg viewBox="0 0 24 24" fill="none" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" /></svg></span>
                </div>
                <p className="small date" data-r="" style={{ "--i": 1 } as CSSProperties}>{shortDate(date)}</p>
                <h3 data-r="" style={{ "--i": 2 } as CSSProperties}>{link ? <Link href={link}><a>{title}</a></Link> : title}</h3>
                {text && <p className="text" data-r="" style={{ "--i": 3 } as CSSProperties}>{text}</p>}
                <div className="tags" data-r="" style={{ "--i": 4 } as CSSProperties}>{tags.map((tag) => <span key={tag} className="pill">{tag}</span>)}</div>
            </article>
        </div>
    )
}

addPropertyControls(BlogCard, {
    title: { type: ControlType.String, title: "Title" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    date: { type: ControlType.Date, title: "Date" },
    slug: { type: ControlType.String, title: "Slug" },
    index: { type: ControlType.Number, title: "Index", defaultValue: 0 },
    link: { type: ControlType.Link, title: "Link" },
    covers: {
        type: ControlType.Array,
        title: "Pictures",
        description: "The articles take turns with these pictures.",
        control: {
            type: ControlType.Object,
            controls: {
                image: { type: ControlType.ResponsiveImage, title: "Picture" },
                about: { type: ControlType.String, title: "Alt text" },
                article: { type: ControlType.String, title: "Only for", placeholder: "Article slug", description: "This article always gets this picture." },
            },
        },
    },
})
