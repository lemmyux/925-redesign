import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { INDUSTRY_CSS, rows } from "./IndustryParts.tsx"

const CSS = `
.sv-925.in-hero .inner { padding-top: 180px; }
.sv-925.in-hero .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; }
.sv-925.in-hero h1 { font-weight: 400; }
.sv-925.in-hero .word { display: block; margin-left: -.035em; font: 400 min(220px, calc(1680px / var(--letters)))/.9 "Instrument Serif", serif; letter-spacing: -.03em; white-space: nowrap; text-transform: uppercase; }
.sv-925.in-hero .label { display: block; margin-top: 14px; font: 500 12px/16px "Instrument Sans", sans-serif; letter-spacing: .04em; text-transform: uppercase; }
.sv-925.in-hero dl { flex: 0 0 260px; margin: 40px 0 0; font-size: 14px; line-height: 1.4; }
.sv-925.in-hero dt { font-weight: 500; }
.sv-925.in-hero dd { margin: 2px 0 0; text-wrap: balance; color: rgba(252,252,252,.6); }
.sv-925.in-hero dd + dt { margin-top: 28px; }
.sv-925.in-hero .cover { height: 460px; margin-top: 72px; overflow: hidden; }
.sv-925.in-hero .cover img { display: block; width: 100%; height: 100%; object-fit: cover; animation: in-hero-drift 14s ease-in-out infinite alternate; }
@keyframes in-hero-drift { from { transform: scale(1.02); } to { transform: scale(1.09) translate3d(-1.2%, 1%, 0); } }
@keyframes in-hero-in { from { opacity: 0; transform: translateY(28px); } }
.sv-925.in-hero .word, .sv-925.in-hero .label, .sv-925.in-hero dl, .sv-925.in-hero .cover { animation: in-hero-in 1s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i, 0) * .1s); }
@container (max-width: 1023px) {
  .sv-925.in-hero .inner { padding-top: 150px; }
  .sv-925.in-hero .top { flex-direction: column; gap: 0; }
  .sv-925.in-hero .word { font-size: min(200px, calc(170cqw / var(--letters))); }
  .sv-925.in-hero dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-flow: column; grid-template-rows: auto auto; gap: 2px 32px; flex: none; width: 100%; max-width: 560px; }
  .sv-925.in-hero dd, .sv-925.in-hero dd + dt { margin: 0; }
  .sv-925.in-hero .cover { height: 400px; margin-top: 48px; }
}
@container (max-width: 600px) {
  .sv-925.in-hero .inner { padding-top: 124px; }
  .sv-925.in-hero dl { gap: 2px 20px; margin-top: 32px; }
  .sv-925.in-hero .cover { height: 300px; margin-top: 40px; }
}
@media (prefers-reduced-motion: reduce) { .sv-925.in-hero * { animation: none !important; } }
`

interface Props { word?: string; label?: string; specs?: string; picture?: { src: string; srcSet?: string; alt?: string }; alt?: string; style?: CSSProperties }

/**
 * Opening section of an industry page: the industry as a giant word, two short facts and a wide picture.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryHero({ word, label, specs, picture, alt, style }: Props) {
    const delay = (i: number) => ({ "--i": i }) as CSSProperties
    if (!word) return null
    return (
        <section className="sv-925 in-hero" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <div className="top">
                    <h1>
                        <span className="word" style={{ "--letters": Math.max(6, word.length) } as CSSProperties}>{word}</span>{" "}
                        <span className="label" style={delay(1)}>{label}</span>
                    </h1>
                    <dl style={delay(2)}>
                        {rows(specs).flatMap(([name, text]) => [<dt key={name}>{name}</dt>, <dd key={`${name}-text`}>{text}</dd>])}
                    </dl>
                </div>
                {picture?.src && <div className="cover" style={delay(3)}><img src={picture.src} srcSet={picture.srcSet} sizes="(max-width: 1220px) 100vw, 1140px" alt={alt || picture.alt || ""} /></div>}
            </div>
        </section>
    )
}

addPropertyControls(IndustryHero, {
    word: { type: ControlType.String, title: "Big word" },
    label: { type: ControlType.String, title: "Label" },
    specs: { type: ControlType.String, title: "Facts", displayTextArea: true, description: "One per line: Name | Text" },
    picture: { type: ControlType.ResponsiveImage, title: "Picture" },
    alt: { type: ControlType.String, title: "Picture description" },
})
