import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { BLOG_CSS, longDate, shortDate, topicsOf, useReveal } from "./BlogParts.tsx"

const CSS = `
.bl-hero .top { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
.bl-hero h1 { font-size: 120px; line-height: 1; white-space: nowrap; }
.bl-hero .intro { max-width: 460px; margin-top: 24px; }
.bl-hero .facts { flex: none; width: 170px; }
.bl-hero .facts div + div { margin-top: 24px; }
.bl-hero .facts .name { font-weight: 500; }
.bl-hero .facts .value { margin-top: 4px; font-size: 14px; line-height: 1.5; color: #ababab; }
.bl-hero .featured { position: relative; margin-top: 64px; }
.bl-hero .picture { height: 311px; overflow: hidden; }
.bl-hero .picture img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale 1.2s cubic-bezier(.22,1,.36,1); }
.bl-hero .caption { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-top: 24px; }
.bl-hero h2 { max-width: 800px; margin-top: 16px; font-size: 48px; line-height: 1.1; text-wrap: balance; }
.bl-hero h2 a::after { content: ""; position: absolute; inset: 0; z-index: 1; }
@media (hover: hover) { .bl-hero .featured:hover .picture img { scale: 1.04; } .bl-hero .featured:hover .red-button { background: #fcfcfc; color: #e11438; } }
@container (max-width: 1023px) {
  .bl-hero h1 { font-size: 96px; }
  .bl-hero h2 { font-size: 42px; }
}
@container (max-width: 600px) {
  .bl-hero .top { flex-direction: column; align-items: flex-start; gap: 32px; }
  .bl-hero h1 { font-size: clamp(56px, 18cqw, 72px); }
  .bl-hero .facts { display: flex; gap: 32px; width: auto; }
  .bl-hero .facts div + div { margin-top: 0; }
  .bl-hero .featured { margin-top: 48px; }
  .bl-hero .picture { height: 240px; }
  .bl-hero .caption { flex-direction: column; align-items: flex-start; }
  .bl-hero h2 { font-size: 34px; }
}
`

interface Props { title?: string; titleRed?: string; intro?: string; topics?: string; picture?: { src: string; srcSet?: string; alt?: string }; article?: string; date?: string; link?: string; button?: string; style?: CSSProperties }

/**
 * Top of the blog page: the title and the newest article.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function BlogHero({ title = "Expert", titleRed = "insights.", intro, topics, picture, article = "The newest article", date, link, button = "Read article", style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    return (
        <div ref={ref} className="bl-925 bl-hero" style={style}>
            <style dangerouslySetInnerHTML={{ __html: BLOG_CSS + CSS }} />
            <div className="top">
                <div>
                    <h1 data-r="">{title} <em>{titleRed}</em></h1>
                    <p className="intro" data-r="" style={{ "--i": 1 } as CSSProperties}>{intro}</p>
                </div>
                <div className="facts" data-r="" style={{ "--i": 2 } as CSSProperties}>
                    <div><p className="name">Latest article</p><p className="value">{longDate(date)}</p></div>
                    <div><p className="name">Topics</p><p className="value">{topics}</p></div>
                </div>
            </div>
            <article className="featured" data-r="" style={{ "--i": 3 } as CSSProperties}>
                <div className="picture">{picture?.src && <img src={picture.src} srcSet={picture.srcSet} sizes="(max-width: 1220px) 100vw, 1140px" alt={picture.alt || ""} />}</div>
                <div className="caption">
                    <div>
                        <p className="small">Featured&nbsp; |&nbsp; {topicsOf(article)[0]}&nbsp; |&nbsp; {shortDate(date)}</p>
                        <h2>{link ? <Link href={link}><a>{article}</a></Link> : article}</h2>
                    </div>
                    <span className="red-button" aria-hidden="true">{button}</span>
                </div>
            </article>
        </div>
    )
}

addPropertyControls(BlogHero, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Expert" },
    titleRed: { type: ControlType.String, title: "Red part", defaultValue: "insights." },
    intro: { type: ControlType.String, title: "Intro", displayTextArea: true },
    topics: { type: ControlType.String, title: "Topics", displayTextArea: true },
    picture: { type: ControlType.ResponsiveImage, title: "Picture" },
    article: { type: ControlType.String, title: "Article" },
    date: { type: ControlType.Date, title: "Date" },
    link: { type: ControlType.Link, title: "Link" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Read article" },
})
