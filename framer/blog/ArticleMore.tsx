import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { altOf, coversControl } from "./ArticleParts.tsx"
import { BLOG_CSS, type Cover, saveCover, shortDate, useReveal, usualCover } from "./BlogParts.tsx"

const CSS = `
.ar-more h2 { margin-top: 24px; font-size: 64px; line-height: 1.05; }
.ar-more .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 24px; margin-top: 64px; }
.ar-more article { position: relative; }
.ar-more .cover { position: relative; aspect-ratio: 558 / 392; border-radius: 4px; overflow: hidden; background: #171819; }
.ar-more .cover img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale 1.2s cubic-bezier(.22,1,.36,1); }
.ar-more .open { position: absolute; top: 16px; right: 16px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 999px; background: #e11438; transition: scale .35s cubic-bezier(.22,1,.36,1); }
.ar-more .open svg { width: 17px; height: 17px; }
.ar-more .date { margin-top: 24px; }
.ar-more h3 { margin-top: 8px; font: 500 24px/1.2 "Instrument Sans", sans-serif; letter-spacing: -.02em; }
.ar-more h3 a { background: linear-gradient(#e11438, #e11438) 0 100% / 0 1px no-repeat; transition: background-size .35s ease; }
.ar-more h3 a::after { content: ""; position: absolute; inset: 0; z-index: 1; }
@media (hover: hover) { .ar-more article:hover .cover img { scale: 1.04; } .ar-more article:hover .open { scale: 1.15; } .ar-more article:hover h3 a { background-size: 100% 1px; } }
@container (max-width: 1023px) { .ar-more h2 { font-size: 56px; } .ar-more .cards { gap: 48px 16px; } }
@container (max-width: 600px) { .ar-more h2 { font-size: 42px; } .ar-more .cards { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } .ar-more h3 { font-size: 22px; } }
`

interface Props {
    kicker?: string; title?: string; titleRed?: string; covers?: Cover[]
    title1?: string; date1?: string; slug1?: string; link1?: string
    title2?: string; date2?: string; slug2?: string; link2?: string
    style?: CSSProperties
}

/**
 * The articles before and after this one, from the CMS.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function ArticleMore(props: Props) {
    const { kicker = "Keep reading", title = "More", titleRed = "articles.", covers = [], style } = props
    const ref = useReveal<HTMLDivElement>()
    const cards = [
        { title: props.title1, date: props.date1, slug: props.slug1 || "", link: props.link1 },
        { title: props.title2, date: props.date2, slug: props.slug2 || "", link: props.link2 },
    ].filter((card) => card.title)
    const first = usualCover(covers, cards[0]?.slug || "")
    return (
        <div ref={ref} className="bl-925 ar-more" style={style}>
            <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />
            <span className="pill dot" data-r="">{kicker}</span>
            <h2 data-r="" style={{ "--i": 1 } as CSSProperties}>{title} <em>{titleRed}</em></h2>
            <div className="cards">
                {cards.map((card, i) => {
                    const usual = usualCover(covers, card.slug)
                    const place = i && usual === first ? (usual + 1) % covers.length : usual
                    const cover = covers[place]
                    return (
                        <article key={card.slug || i} data-r="" style={{ "--i": i } as CSSProperties} onClickCapture={() => saveCover(card.slug, place)}>
                            <div className="cover">
                                {cover?.image?.src && <img src={cover.image.src} srcSet={cover.image.srcSet} sizes="(max-width: 809px) 100vw, 560px" alt={altOf(cover)} loading="lazy" decoding="async" />}
                                <span className="open"><svg viewBox="0 0 24 24" fill="none" stroke="#fcfcfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" /></svg></span>
                            </div>
                            <p className="small date">{shortDate(card.date)}</p>
                            <h3>{card.link ? <Link href={card.link}><a>{card.title}</a></Link> : card.title}</h3>
                        </article>
                    )
                })}
            </div>
        </div>
    )
}

const text = (title: string) => ({ type: ControlType.String, title }) as const
addPropertyControls(ArticleMore, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Keep reading" },
    title: { type: ControlType.String, title: "Title", defaultValue: "More" },
    titleRed: { type: ControlType.String, title: "Red part", defaultValue: "articles." },
    title1: text("Article 1"),
    date1: { type: ControlType.Date, title: "Date 1" },
    slug1: text("Slug 1"),
    link1: { type: ControlType.Link, title: "Link 1" },
    title2: text("Article 2"),
    date2: { type: ControlType.Date, title: "Date 2" },
    slug2: text("Slug 2"),
    link2: { type: ControlType.Link, title: "Link 2" },
    covers: coversControl,
})
