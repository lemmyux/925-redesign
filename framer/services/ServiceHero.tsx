import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { Go, rows, SERVICE_CSS, styled } from "./ServiceParts.tsx"

const OWL = `<g transform="translate(3.51 1.51)"><path d="M0.94 0.88C0.38 5.73 3.85 8.51 7.04 8.51C11.17 8.51 13.74 6.44 14.30 0.88" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(0.22 7.99)"><path d="M5.94 0.88C2.95 3.54 0.73 9.90 0.88 17.06C1.04 23.43 3.43 28.20 7.01 31.46" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(15.91 5.96)"><path d="M0.88 0.88C4.30 5.25 6.24 13.12 6.92 21.48C7.32 26.65 7.32 29.83 7.16 32.61" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(15.62 9.46)"><path d="M3.23 0.88C0.36 5.25 0.20 12.81 2.27 19.17C3.78 23.74 5.69 26.93 7.44 29.11" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(13.36 33.06)"><path d="M0.88 0.88V3.90" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(11.93 36.08)"><path d="M0.88 2.31C0.88 1.51 1.51 0.88 2.31 0.88C3.10 0.88 3.74 1.51 3.74 2.31" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(-0.40 38.57)"><path d="M0.88 0.88H25.93" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(2.72 -4.16)"><path d="M1.72 6.39L0.88 0.88L4.47 3.96M11.74 4.05L16.49 2.17L15.65 4.40L15.07 6.57" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(6.38 -2.09)"><path d="M0.88 1.90C2.81 0.53 6.04 0.53 8.10 1.90" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.76"></path></g><g transform="translate(5.54 1.61)"><path d="M0.52 0.82C2.02 0.07 3.84 0.71 4.96 3.27M9.61 0.82C8.11 0.07 6.29 0.71 5.17 3.27" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.05"></path></g><g transform="translate(6.72 2.97)"><path d="M0.52 1.49C0.52 1.74 0.63 1.99 0.81 2.17C0.99 2.35 1.23 2.45 1.49 2.45C1.74 2.45 1.99 2.35 2.17 2.17C2.35 1.99 2.45 1.74 2.45 1.49C2.45 1.23 2.35 0.99 2.17 0.81C1.99 0.62 1.74 0.52 1.49 0.52C1.23 0.52 0.99 0.62 0.81 0.81C0.63 0.99 0.52 1.23 0.52 1.49ZM5.33 1.49C5.33 1.74 5.43 1.99 5.61 2.17C5.79 2.35 6.04 2.45 6.29 2.45C6.55 2.45 6.79 2.35 6.97 2.17C7.15 1.99 7.26 1.74 7.26 1.49C7.26 1.23 7.15 0.99 6.97 0.81C6.79 0.62 6.55 0.52 6.29 0.52C6.04 0.52 5.79 0.62 5.61 0.81C5.43 0.99 5.33 1.23 5.33 1.49Z" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.05"></path></g><g transform="translate(9.71 4.44)"><path d="M0.52 0.76C0.52 1.73 0.74 2.47 0.90 3.12C1.06 2.47 1.27 1.73 1.27 0.76C1.06 0.44 0.74 0.44 0.52 0.76Z" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.05"></path></g>`

const CSS = `
.sv-925.sv-hero { overflow: hidden; text-align: center; }
.sv-925.sv-hero .art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 40%; animation: sv-hero-drift 16s ease-in-out infinite alternate; }
.sv-925.sv-hero::after { content: ""; position: absolute; inset: auto 0 0; height: 120px; background: linear-gradient(transparent, #000); }
@keyframes sv-hero-drift { to { transform: scale(1.07) translate3d(-1.2%, -1%, 0); } }
@keyframes sv-hero-in { from { opacity: 0; transform: translateY(24px); } }
.sv-925.sv-hero .inner { display: flex; flex-direction: column; align-items: center; padding: 180px 40px 56px; }
.sv-925.sv-hero .inner > * { animation: sv-hero-in 1s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i, 0) * .08s); }
.sv-925.sv-hero .owl { width: 27px; height: 44px; overflow: visible; }
.sv-925.sv-hero h1 { max-width: 1140px; margin-top: 24px; font: 400 80px/1 "Instrument Serif", serif; letter-spacing: -.03em; text-wrap: balance; white-space: pre-line; }
.sv-925.sv-hero h1 em { font-style: italic; }
.sv-925.sv-hero .text { max-width: 780px; margin-top: 24px; font-size: 18px; color: rgba(255,255,255,.72); }
.sv-925.sv-hero .tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 40px; margin-top: 24px; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: rgba(252,252,252,.6); }
.sv-925.sv-hero .tags li::before { content: "·"; margin-right: 8px; }
.sv-925.sv-hero .buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 24px; }
.sv-925.sv-hero .cited { width: 100%; margin-top: 56px; }
.sv-925.sv-hero .cited > p { font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: .04em; text-transform: uppercase; color: rgba(252,252,252,.5); }
.sv-925.sv-hero .cited .strip { overflow: hidden; margin-top: 20px; -webkit-mask: linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent); mask: linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent); }
.sv-925.sv-hero .cited .track { display: flex; width: max-content; animation: sv-hero-loop 30s linear infinite; }
.sv-925.sv-hero .cited ul { display: flex; flex: none; }
.sv-925.sv-hero .cited li { padding-right: 64px; font-size: 24px; font-weight: 500; line-height: 1.3; }
@keyframes sv-hero-loop { to { transform: translateX(-25%); } }
@container (max-width: 1023px) { .sv-925.sv-hero .inner { padding: 160px 40px 48px; } .sv-925.sv-hero h1 { font-size: 64px; } }
@container (max-width: 600px) { .sv-925.sv-hero .inner { padding: 132px 20px 40px; } .sv-925.sv-hero h1 { font-size: 46px; white-space: normal; } .sv-925.sv-hero .text { font-size: 16px; } .sv-925.sv-hero .tags { gap: 8px 20px; } .sv-925.sv-hero .cited li { padding-right: 40px; font-size: 20px; } }
@media (prefers-reduced-motion: reduce) { .sv-925.sv-hero .art, .sv-925.sv-hero .inner > *, .sv-925.sv-hero .track { animation: none; } }
`

interface Props { title?: string; text?: string; tags?: string; citedLabel?: string; cited?: string; button?: string; second?: string; secondLink?: string; art?: { src: string; alt?: string }; style?: CSSProperties }

/**
 * Opening section of a service page: headline, answer text, tags, two buttons and a moving row of names.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceHero({ title, text, tags, citedLabel, cited, button = "Book a session", second = "See our work", secondLink, art, style }: Props) {
    const names = rows((cited || "").split(",").join("\n")).map(([name]) => name)
    const delay = (i: number) => ({ "--i": i }) as CSSProperties
    if (!title) return null
    return (
        <section className="sv-925 sv-hero" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            {art?.src && <img className="art" src={art.src} alt="" />}
            <div className="inner">
                <svg className="owl" viewBox="0 -4 27 44" fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: OWL }} />
                <h1 style={delay(1)}>{styled(title)}</h1>
                {text && <p className="text" style={delay(2)}>{text}</p>}
                {tags && <ul className="tags" style={delay(3)}>{tags.split(",").map((tag) => <li key={tag}>{tag.trim()}</li>)}</ul>}
                <div className="buttons" style={delay(4)}>
                    <Go to="#book-call" className="button red">{button}</Go>
                    {secondLink && <Link href={secondLink}><a className="button white">{second}</a></Link>}
                </div>
                {names.length > 0 && (
                    <div className="cited" style={delay(5)}>
                        <p>{citedLabel}</p>
                        <div className="strip"><div className="track">
                            {[0, 1, 2, 3].map((copy) => <ul key={copy} aria-hidden={copy > 0}>{names.map((name) => <li key={name}>{name}</li>)}</ul>)}
                        </div></div>
                    </div>
                )}
            </div>
        </section>
    )
}

addPropertyControls(ServiceHero, {
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    tags: { type: ControlType.String, title: "Tags", description: "Separate with commas" },
    citedLabel: { type: ControlType.String, title: "Row label" },
    cited: { type: ControlType.String, title: "Row names", description: "Separate with commas" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Book a session" },
    second: { type: ControlType.String, title: "Button 2", defaultValue: "See our work" },
    secondLink: { type: ControlType.Link, title: "Link 2" },
    art: { type: ControlType.ResponsiveImage, title: "Background" },
})
