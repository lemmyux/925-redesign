import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { arrow, CASE_CSS, numbers, totalOf, two, useCases, useReveal } from "./CaseParts.tsx"

const CSS = `
.cs-banner { padding-top: 24px; }
.cs-banner .tile { position: relative; box-sizing: border-box; min-height: 225px; padding: 40px; border-radius: 4px; overflow: hidden; background: #171819; }
.cs-banner img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.cs-banner .tile::before { content: ""; position: absolute; inset: 0; z-index: 1; background: rgb(0 0 0 / .5); }
.cs-banner .invite { position: relative; z-index: 2; }
.cs-banner h2 { margin: 4px 0 24px; font: italic 400 48px/1.1 "Instrument Serif", serif; letter-spacing: -.04em; text-wrap: balance; }
@container (max-width: 1023px) { .cs-banner { padding-top: 16px; } .cs-banner h2 { font-size: 42px; } }
@container (max-width: 600px) { .cs-banner .tile { padding: 32px 24px; } .cs-banner h2 { margin-top: 12px; font-size: 34px; } }
`

interface Props { label?: string; total?: number; title?: string; button?: string; link?: string; picture?: { src: string; srcSet?: string }; style?: CSSProperties }

/**
 * Invitation under the first projects.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function CaseBanner({ label = "case studies", total = 16, title = "Building something like these? Tell us about your product.", button = "Book a session", link, picture, style }: Props) {
    const ref = useReveal<HTMLDivElement>()
    const count = totalOf(useCases(), total)
    const action = <a className="button white">{button}{arrow}</a>
    return (
        <div ref={ref} className="cs-925 cs-banner" style={style}>
            <style dangerouslySetInnerHTML={{ __html: CASE_CSS + CSS }} />
            <div className="tile" data-r="">
                {picture?.src && <img src={picture.src} srcSet={picture.srcSet} sizes="(max-width: 1220px) 100vw, 1140px" alt="" loading="lazy" decoding="async" />}
                <div className="invite">
                    <p className="small">{numbers(`${two(count)} ${label}`)}</p>
                    <h2>{title}</h2>
                    {link ? <Link href={link}>{action}</Link> : action}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(CaseBanner, {
    label: { type: ControlType.String, title: "Label", defaultValue: "case studies" },
    total: { type: ControlType.Number, title: "Projects", defaultValue: 16, step: 1, displayStepper: true, description: "Used until the page has counted the CMS projects." },
    title: { type: ControlType.String, title: "Title", displayTextArea: true },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
    link: { type: ControlType.Link, title: "Button link" },
    picture: { type: ControlType.ResponsiveImage, title: "Picture" },
})
