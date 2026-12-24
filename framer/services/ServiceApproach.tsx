import { useEffect, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, isCanvas, rows, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"

const CSS = `
.sv-925.sv-approach .body { position: relative; margin-top: 64px; padding-left: 380px; }
.sv-925.sv-approach .detail { position: absolute; left: 0; top: 0; translate: 0 var(--y); transition: translate .6s cubic-bezier(.22,1,.36,1); }
.sv-925.sv-approach .detail b { font: 600 40px/1 "Doto", monospace; color: #e11438; }
.sv-925.sv-approach .detail small { font: 600 16px/1 "Doto", monospace; color: #6b6b69; }
.sv-925.sv-approach .detail p { margin-top: 16px; font-weight: 500; }
.sv-925.sv-approach .detail .gate { display: inline-block; margin-top: 16px; padding: 8px 15px; border: 1px solid #39393b; border-radius: 999px; font-size: 14px; font-weight: 500; line-height: 21px; }
.sv-925.sv-approach li { position: relative; display: grid; grid-template-columns: 40px 1fr 320px; align-items: center; min-height: 128px; border-bottom: 1px solid rgba(255,255,255,.14); }
.sv-925.sv-approach li::after { content: ""; position: absolute; inset: auto 0 -2px; height: 3px; background: linear-gradient(90deg, #e11438, rgba(255,140,128,.8) 55%, rgba(255,255,255,.15)); transform: scaleX(0); transform-origin: 0 50%; transition: transform .6s cubic-bezier(.22,1,.36,1); }
.sv-925.sv-approach li.is-active::after { transform: scaleX(1); }
.sv-925.sv-approach li > * { transition: color .35s ease, opacity .35s ease; }
.sv-925.sv-approach .number { align-self: end; margin-bottom: 30px; font: 600 16px/1 "Doto", monospace; color: #6b6b69; }
.sv-925.sv-approach h3 { font: 400 80px/1 "Instrument Serif", serif; letter-spacing: -.03em; white-space: nowrap; color: #6b6b69; }
.sv-925.sv-approach li p { font-size: 14px; line-height: 1.5; text-align: right; color: #8c8c8c; }
.sv-925.sv-approach .is-active .number { color: #e11438; }
.sv-925.sv-approach .is-active h3, .sv-925.sv-approach .is-active p { color: #fcfcfc; }
@container (max-width: 1160px) { .sv-925.sv-approach .body { padding-left: 220px; } }
@container (max-width: 1023px) { .sv-925.sv-approach .body { margin-top: 48px; padding-left: 0; } .sv-925.sv-approach .detail { display: none; } .sv-925.sv-approach h3 { font-size: 64px; } }
@container (max-width: 600px) { .sv-925.sv-approach .body { margin-top: 32px; } .sv-925.sv-approach li { grid-template-columns: 32px 1fr; padding: 20px 0; } .sv-925.sv-approach .number { margin-bottom: 8px; } .sv-925.sv-approach h3 { font-size: 48px; } .sv-925.sv-approach li p { grid-column: 1 / -1; margin-top: 12px; text-align: left; } }
@media (prefers-reduced-motion: reduce) { .sv-925.sv-approach .detail, .sv-925.sv-approach li::after { transition: none; } }
`

interface Props { kicker?: string; title?: string; text?: string; steps?: string; gate?: string; style?: CSSProperties }

/**
 * Large step words. The step in the middle of the screen, or under the pointer, lights up and shows its output.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceApproach({ kicker = "Our approach", title, text, steps, gate = "Review gate", style }: Props) {
    const ref = useReveal<HTMLElement>()
    const list = useRef<HTMLOListElement>(null)
    const hovering = useRef(false)
    const [active, setActive] = useState(2)
    const items = rows(steps)

    useEffect(() => {
        const el = list.current
        if (!el || isCanvas()) return
        let frame = 0
        const follow = () => {
            frame = 0
            const box = el.getBoundingClientRect()
            if (hovering.current || box.bottom < 0 || box.top > window.innerHeight) return
            const middle = window.innerHeight * 0.55
            const gaps = Array.from(el.children).map((row) => {
                const r = row.getBoundingClientRect()
                return Math.abs(r.top + r.height / 2 - middle)
            })
            setActive(gaps.indexOf(Math.min(...gaps)))
        }
        const request = () => { if (!frame) frame = requestAnimationFrame(follow) }
        window.addEventListener("scroll", request, { passive: true })
        return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", request) }
    }, [])

    const current = items[active] || []
    const top = Math.max(0, Math.min((items.length - 1) * 128 - 20, active * 128 - 20))
    if (!title) return null
    return (
        <section ref={ref} id="our-approach" className="sv-925 sv-approach" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="inner">
                <Head kicker={kicker} title={title} text={text} />
                <div className="body">
                    <div className="detail" aria-hidden="true" style={{ "--y": `${top}px` } as CSSProperties}>
                        <b>{String(active + 1).padStart(2, "0")}</b> <small>/{String(items.length).padStart(2, "0")}</small>
                        {current[2] && <p>Output: {current[2]}</p>}
                        <span className="gate">{gate}</span>
                    </div>
                    <ol ref={list} onPointerLeave={() => (hovering.current = false)}>
                        {items.map(([name, detail], i) => (
                            <li key={i} className={i === active ? "is-active" : ""} onPointerEnter={(e) => { if (e.pointerType === "mouse") { hovering.current = true; setActive(i) } }}>
                                <span className="number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                <h3>{name}</h3>
                                <p>{detail}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(ServiceApproach, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Our approach" },
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    steps: { type: ControlType.String, title: "Steps", displayTextArea: true, description: "One per line: Word | Text | Output" },
    gate: { type: ControlType.String, title: "Small pill", defaultValue: "Review gate" },
})
