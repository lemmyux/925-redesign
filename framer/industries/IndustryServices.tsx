import { type CSSProperties } from "react"
// @ts-ignore Link is what Framer's own pages use for internal links
import { addPropertyControls, ControlType, Link } from "framer"
import { Head, INDUSTRY_CSS, rows, useReveal } from "./IndustryParts.tsx"

const CSS = `
.sv-925.in-services .flow { position: relative; margin-top: 64px; }
.sv-925.in-services .source { position: relative; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; padding-left: 88px; background: linear-gradient(90deg, rgba(225,20,56,.95), rgba(225,20,56,.35) 45%, rgba(255,255,255,.07)) border-box; }
.sv-925.in-services .source::before { content: ""; position: absolute; left: -3px; top: 0; bottom: 0; width: 6px; border-radius: 3px; background: #e11438; }
.sv-925.in-services h3 { font: 500 16px/1.6 "Instrument Sans", sans-serif; }
.sv-925.in-services .source p, .sv-925.in-services li { font-size: 14px; line-height: 1.5; color: rgba(255,255,255,.65); }
.sv-925.in-services .button { margin-top: 64px; }
.sv-925.in-services .group { transition: opacity .3s ease; }
.sv-925.in-services li { transition: color .3s ease; }
@media (hover: hover) { .sv-925.in-services .flow:hover .group:not(:hover) { opacity: .45; } .sv-925.in-services .group:hover li { color: #fcfcfc; } }
@container (min-width: 1024px) {
  .sv-925.in-services .flow { height: var(--height); }
  .sv-925.in-services .group > * { position: absolute; }
  .sv-925.in-services .source { left: 0; top: var(--top); width: 33.3333%; height: var(--tall); border-right: 1px solid rgba(255,255,255,.14); }
  .sv-925.in-services .band { left: 33.3333%; top: 0; width: 66.6667%; height: 100%; pointer-events: none; }
  .sv-925.in-services .group ul { right: 0; top: var(--list); display: flex; flex-direction: column; gap: 11px; }
  .sv-925.in-services li { box-sizing: border-box; display: flex; align-items: center; justify-content: flex-end; height: var(--row); padding-right: 15px; border-right: 4px solid rgba(255,255,255,.35); white-space: nowrap; }
  .sv-925.in-services[data-anim] .source { clip-path: inset(0 100% 0 -4px); transition: clip-path .7s cubic-bezier(.22,1,.36,1); transition-delay: calc(var(--i) * .12s); }
  .sv-925.in-services[data-anim] .band { clip-path: inset(0 100% 0 0); transition: clip-path 1s cubic-bezier(.4,0,.2,1); transition-delay: calc(var(--i) * .12s + .35s); }
  .sv-925.in-services[data-anim] li { opacity: 0; transition: opacity .5s ease, color .3s ease; transition-delay: calc(var(--i) * .12s + .95s), 0s; }
  .sv-925.in-services[data-anim] .flow[data-on] .source { clip-path: inset(0 0 0 -4px); }
  .sv-925.in-services[data-anim] .flow[data-on] .band { clip-path: inset(0); }
  .sv-925.in-services[data-anim] .flow[data-on] li { opacity: 1; }
  .sv-925.in-services[data-anim] .flow[data-r] { opacity: 1; translate: none; }
}
@container (max-width: 1023px) {
  .sv-925.in-services .flow { display: grid; gap: 24px; margin-top: 48px; }
  .sv-925.in-services .band { display: none; }
  .sv-925.in-services .source { min-height: 104px; padding: 20px 24px; }
  .sv-925.in-services li { padding: 14px 24px; border-right: 4px solid rgba(255,255,255,.35); background: rgba(255,255,255,.05); }
  .sv-925.in-services li + li { margin-top: 8px; }
  .sv-925.in-services .group ul { margin-top: 8px; }
  .sv-925.in-services .button { margin-top: 48px; }
}
@media (prefers-reduced-motion: reduce) { .sv-925.in-services[data-anim] :is(.source, .band) { clip-path: none; transition: none; } .sv-925.in-services[data-anim] li { opacity: 1; transition: none; } }
`

// Sizes from the design: each group gets a little shorter, results spread wider than their source.
const TALL = [150, 120, 96]
const SOURCE_GAP = 24
const ROW_GAP = 11

function measure(groups: string[][]) {
    const sizes = groups.map(([, , list], i) => {
        const items = (list || "").split(",").map((item) => item.trim()).filter(Boolean)
        const tall = TALL[Math.min(i, TALL.length - 1)]
        return { items, tall, row: tall / Math.max(1, items.length) }
    })
    const left = sizes.reduce((sum, { tall }) => sum + tall, 0) + SOURCE_GAP * (sizes.length - 1)
    const right = sizes.reduce((sum, { items, tall }) => sum + tall + ROW_GAP * items.length, 0) - ROW_GAP
    const height = Math.max(left, right)
    let top = (height - left) / 2
    let list = (height - right) / 2
    const placed = sizes.map((size) => {
        const group = { ...size, top, list }
        top += size.tall + SOURCE_GAP
        list += size.tall + ROW_GAP * size.items.length
        return group
    })
    return { height, placed }
}

interface Props { kicker?: string; title?: string; text?: string; groups?: string; button?: string; link?: string; style?: CSSProperties }

/**
 * Services as a flow: each service on the left spreads into what it delivers on the right.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryServices({ kicker, title, text, groups, button = "Explore our services", link, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    const data = rows(groups)
    const { height, placed } = measure(data)
    return (
        <section ref={ref} className="sv-925 in-services" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} />
                <div className="flow" data-r="" style={{ "--height": `${height}px` } as CSSProperties}>
                    {placed.map(({ items, tall, row, top, list }, i) => (
                        <div key={i} className="group" style={{ "--i": i, "--top": `${top}px`, "--tall": `${tall}px`, "--list": `${list}px`, "--row": `${row}px` } as CSSProperties}>
                            <div className="source"><h3>{data[i][0]}</h3><p>{data[i][1]}</p></div>
                            <svg className="band" viewBox={`0 0 760 ${height}`} preserveAspectRatio="none" aria-hidden="true">
                                {items.map((item, k) => {
                                    const a = top + k * row
                                    const b = list + k * (row + ROW_GAP)
                                    return <path key={item} d={`M0 ${a}C380 ${a} 380 ${b} 760 ${b}V${b + row}C380 ${b + row} 380 ${a + row} 0 ${a + row}Z`} fill="#fff" fillOpacity={k ? 0.05 : 0.08} />
                                })}
                            </svg>
                            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                    ))}
                </div>
                {link && <Link href={link}><a className="button red">{button}</a></Link>}
            </div>
        </section>
    )
}

addPropertyControls(IndustryServices, {
    kicker: { type: ControlType.String, title: "Label" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    groups: { type: ControlType.String, title: "Services", displayTextArea: true, description: "One per line: Service | Text | Result, Result, Result" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Explore our services" },
    link: { type: ControlType.Link, title: "Link" },
})
