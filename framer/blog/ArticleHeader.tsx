import { useEffect, useState, type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { altOf, coversControl, shapeOf, splitTitle, useFacts } from "./ArticleParts.tsx"
import { BLOG_CSS, type Cover, savedCover, shortDate, useReveal, usualCover } from "./BlogParts.tsx"

const CSS = `
.ar-head .row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 752px); gap: 32px; align-items: start; padding-bottom: 48px; border-bottom: 1px solid #39393b; }
.ar-head .back { display: inline-flex; align-items: center; gap: 8px; min-height: 26px; font-weight: 500; }
.ar-head .back svg { width: 16px; height: 16px; transition: translate .3s ease; }
.ar-head h1 { font-size: 64px; line-height: 1.05; text-wrap: balance; }
.ar-head .facts { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; min-height: 32px; margin: 40px 0 0; }
.ar-head .facts > div { display: flex; align-items: center; gap: 8px; }
.ar-head dt { color: #ababab; }
.ar-head dd { margin: 0; font-weight: 500; }
.ar-head .by { gap: 12px !important; }
.ar-head .by img { width: 32px; height: 32px; border-radius: 999px; object-fit: cover; object-position: 50% 15%; }
.ar-head .by .role { color: #ababab; font-weight: 400; }
.ar-head .cover { margin-top: 48px; border-radius: 4px; overflow: hidden; background: #171819; }
.ar-head .cover img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ar-head .strip { overflow: hidden; background: #e11438; padding: 14px 0; }
.ar-head .strip div { display: flex; width: max-content; animation: ar-strip 40s linear infinite; }
.ar-head .strip span { padding-right: 32px; white-space: nowrap; }
.ar-head .strip span:nth-child(odd) { font-weight: 500; }
@keyframes ar-strip { to { transform: translateX(-50%); } }
@media (hover: hover) { .ar-head .back:hover svg { translate: -4px 0; } }
@media (prefers-reduced-motion: reduce) { .ar-head .strip div { animation: none; } }
@container (max-width: 1023px) { .ar-head .row { grid-template-columns: minmax(0, 1fr); } .ar-head h1 { font-size: 56px; } .ar-head .facts { justify-content: flex-start; } }
@container (max-width: 600px) { .ar-head .row { padding-bottom: 32px; } .ar-head h1 { font-size: 42px; } .ar-head .facts { margin-top: 32px; } .ar-head .cover { margin-top: 32px; } .ar-head .strip { padding: 10px 0; } }
`

interface Picture { src: string; srcSet?: string; alt?: string }
interface Props { title?: string; date?: string; author?: string; role?: string; photo?: Picture; slug?: string; back?: string; backLink?: string; strip?: string; stripText?: string; pictureFrom?: "project" | "cms"; picture?: Picture; covers?: Cover[]; style?: CSSProperties }

/**
 * Top of every article. Title, date and author come from the CMS.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function ArticleHeader({ title = "Article title", date, author, role, photo, slug = "", back = "Back to blog", backLink, strip = "925studios", stripText = "AI design agency", pictureFrom = "project", picture, covers = [], style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const { minutes, updated, author: named } = useFacts()
    const [kept, setKept] = useState<number | null>(null)
    useEffect(() => setKept(savedCover(slug, covers.length)), [slug, covers.length])
    const cover = covers[kept ?? usualCover(covers, slug)]
    const image = pictureFrom === "cms" && picture?.src ? picture : cover?.image
    const alt = pictureFrom === "cms" && picture?.src ? picture.alt || title : altOf(cover)
    const [start, red, year] = splitTitle(title)
    // The photo is Yusuf's, so only the articles signed by Yusuf show it.
    const signed = named || author || "925studios"
    const face = /yusuf/i.test(signed) && photo?.src
    return (
        <div ref={ref} className="bl-925 ar-head" style={style}>
            <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />
            <div className="row">
                <Link href={backLink || "/blog"}><a className="back"><svg viewBox="0 0 24 24" fill="none" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 17H7V7M17 7 7 17" transform="rotate(45 12 12)" /></svg>{back}</a></Link>
                <div>
                    <h1 data-r="">{start}<em>{red}</em>{year}</h1>
                    <dl className="facts" data-r="" style={{ "--i": 1 } as CSSProperties}>
                        <div className="by">{face && <img src={photo.src} srcSet={photo.srcSet} sizes="32px" alt="" />}<dt hidden>Author</dt><dd>{signed}{role && !named && <span className="role">, {role}</span>}</dd></div>
                        {updated && <div><dt>Updated</dt><dd>{updated}</dd></div>}
                        {shortDate(date) && <div><dt>Date</dt><dd>{shortDate(date)}</dd></div>}
                        {minutes > 0 && <div><dt>Read</dt><dd>{minutes} min</dd></div>}
                    </dl>
                </div>
            </div>
            <div className="cover" data-r="" style={{ "--i": 2 } as CSSProperties}>
                {image?.src && <div style={{ aspectRatio: String(shapeOf(image.src)) }}><img src={image.src} srcSet={image.srcSet} sizes="(max-width: 1220px) 100vw, 1140px" alt={alt} /></div>}
                <div className="strip" aria-hidden="true"><div>{Array.from({ length: 16 }, (_, i) => [<span key={`a${i}`}>{strip}</span>, <span key={`b${i}`}>{stripText}</span>])}</div></div>
            </div>
        </div>
    )
}

addPropertyControls(ArticleHeader, {
    title: { type: ControlType.String, title: "Title" },
    date: { type: ControlType.Date, title: "Date" },
    author: { type: ControlType.String, title: "Author" },
    role: { type: ControlType.String, title: "Role" },
    photo: { type: ControlType.ResponsiveImage, title: "Yusuf photo" },
    slug: { type: ControlType.String, title: "Slug" },
    back: { type: ControlType.String, title: "Back text", defaultValue: "Back to blog" },
    backLink: { type: ControlType.Link, title: "Back link" },
    strip: { type: ControlType.String, title: "Strip name", defaultValue: "925studios" },
    stripText: { type: ControlType.String, title: "Strip text", defaultValue: "AI design agency" },
    pictureFrom: { type: ControlType.Enum, title: "Picture from", options: ["project", "cms"], optionTitles: ["Pictures below", "CMS image"], defaultValue: "project" },
    picture: { type: ControlType.ResponsiveImage, title: "CMS image" },
    covers: coversControl,
})
