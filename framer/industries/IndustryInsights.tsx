import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { INDUSTRY_CSS, rows, styled, useReveal } from "./IndustryParts.tsx"
import ArticleCards from "./ArticleCards.tsx"

const CSS = `
.sv-925.in-insights .intro { max-width: 440px; margin-top: 24px; color: #ababab; }
.sv-925.in-insights .button { gap: 8px; }
.sv-925.in-insights .button svg { width: 16px; height: 16px; }
.sv-925.in-insights .cards { margin-top: 64px; }
@container (max-width: 1023px) { .sv-925.in-insights .cards { margin-top: 48px; } }
`

type Picture = { src: string; srcSet?: string; alt?: string }
interface Props { kicker?: string; title?: string; text?: string; articles?: string; picture1?: Picture; picture2?: Picture; picture3?: Picture; picture4?: Picture; link?: string; style?: CSSProperties }

/**
 * Four blog articles about one industry.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryInsights({ kicker = "Insights", title, text, articles, picture1, picture2, picture3, picture4, link, style }: Props) {
    const pictures = [picture1, picture2, picture3, picture4]
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    const cards = rows(articles).map(([name, category, date, slug], i) => ({ title: name, category, date, link: slug && `/blog/${slug}`, picture: pictures[i % 4] }))
    return (
        <section ref={ref} className="sv-925 in-insights" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <div className="head">
                    <div>
                        <div data-r=""><span className="pill">{kicker}</span></div>
                        <h2 data-r="" style={{ "--i": 1 } as CSSProperties}>{styled(title)}</h2>
                        <p className="intro" data-r="" style={{ "--i": 2 } as CSSProperties}>{text}</p>
                    </div>
                    {link && <div data-r="" style={{ "--i": 2 } as CSSProperties}><Link href={link}><a className="button red">View all articles<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" /></svg></a></Link></div>}
                </div>
                <div className="cards"><ArticleCards articles={cards} linkLabel="Read article" /></div>
            </div>
        </section>
    )
}

addPropertyControls(IndustryInsights, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Insights" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    articles: { type: ControlType.String, title: "Articles", displayTextArea: true, description: "One per line: Title | Category | Date | Address of the post after /blog/" },
    picture1: { type: ControlType.ResponsiveImage, title: "Picture 1" },
    picture2: { type: ControlType.ResponsiveImage, title: "Picture 2" },
    picture3: { type: ControlType.ResponsiveImage, title: "Picture 3" },
    picture4: { type: ControlType.ResponsiveImage, title: "Picture 4" },
    link: { type: ControlType.Link, title: "All articles" },
})
