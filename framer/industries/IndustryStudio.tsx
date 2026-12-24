import { useEffect, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Head, isCanvas, rows, INDUSTRY_CSS, useReveal } from "./IndustryParts.tsx"

const LAUREL = `<g transform="translate(10.98 21.82)"><path d="M27.49 61.72C21.25 60.05 15.56 56.76 10.99 52.19C6.42 47.62 3.14 41.94 1.47 35.70C-0.19 29.46 -0.19 22.89 1.47 16.65C3.14 10.41 6.42 4.72 10.99 0.15" stroke="#E11438" stroke-width="0.43"></path></g><g transform="translate(57.47 21.82)"><path d="M0.05 61.72C6.29 60.05 11.98 56.76 16.55 52.19C21.12 47.62 24.40 41.94 26.07 35.70C27.74 29.46 27.74 22.89 26.07 16.65C24.40 10.41 21.12 4.72 16.55 0.15" stroke="#E11438" stroke-width="0.43"></path></g><g transform="translate(32.60 80.84)"><path d="M5.33 0.36C2.10 1.10 -0.27 2.75 0.02 4.05C0.32 5.34 3.18 5.78 6.41 5.03C9.64 4.29 12.01 2.64 11.71 1.35C11.41 0.05 8.56 -0.38 5.33 0.36Z" fill="#E11438"></path></g><g transform="translate(23.60 77.46)"><path d="M6.08 0.00C2.76 -0.10 0.04 0.87 0.00 2.19C-0.04 3.52 2.60 4.69 5.91 4.80C9.22 4.92 11.94 3.94 11.99 2.61C12.03 1.29 9.39 0.12 6.08 0.00Z" fill="#E11438"></path></g><g transform="translate(16.19 71.13)"><path d="M6.48 0.59C3.31 -0.37 0.43 -0.13 0.04 1.13C-0.34 2.40 1.91 4.21 5.07 5.18C8.24 6.15 11.13 5.91 11.51 4.64C11.90 3.37 9.65 1.56 6.48 0.59Z" fill="#E11438"></path></g><g transform="translate(10.88 62.63)"><path d="M6.51 1.74C3.70 -0.01 0.86 -0.52 0.15 0.59C-0.54 1.71 1.16 4.05 3.97 5.81C6.78 7.56 9.63 8.07 10.33 6.95C11.03 5.83 9.32 3.49 6.51 1.74Z" fill="#E11438"></path></g><g transform="translate(8.00 52.84)"><path d="M6.20 3.04C3.94 0.62 1.33 -0.60 0.36 0.29C-0.60 1.20 0.43 3.89 2.69 6.32C4.95 8.74 7.57 9.97 8.54 9.07C9.51 8.16 8.46 5.47 6.20 3.04Z" fill="#E11438"></path></g><g transform="translate(7.67 42.58)"><path d="M5.64 4.29C4.08 1.36 1.87 -0.50 0.70 0.11C-0.46 0.74 -0.14 3.61 1.40 6.54C2.96 9.46 5.17 11.33 6.34 10.71C7.51 10.09 7.19 7.21 5.64 4.29Z" fill="#E11438"></path></g><g transform="translate(9.75 32.60)"><path d="M5.03 5.33C4.29 2.10 2.64 -0.27 1.35 0.02C0.05 0.32 -0.38 3.18 0.36 6.41C1.10 9.64 2.75 12.01 4.05 11.71C5.34 11.41 5.78 8.56 5.03 5.33Z" fill="#E11438"></path></g><g transform="translate(13.72 23.60)"><path d="M4.80 6.08C4.92 2.76 3.94 0.04 2.61 0.00C1.29 -0.04 0.12 2.60 0.00 5.91C-0.10 9.22 0.87 11.94 2.19 11.99C3.52 12.03 4.69 9.39 4.80 6.08Z" fill="#E11438"></path></g><g transform="translate(19.09 16.19)"><path d="M5.18 6.48C6.15 3.31 5.91 0.43 4.64 0.04C3.37 -0.34 1.56 1.91 0.59 5.07C-0.37 8.24 -0.13 11.13 1.13 11.51C2.40 11.90 4.21 9.65 5.18 6.48Z" fill="#E11438"></path></g><g transform="translate(51.66 80.84)"><path d="M6.41 0.36C3.18 -0.38 0.32 0.05 0.02 1.35C-0.27 2.64 2.10 4.29 5.33 5.03C8.56 5.78 11.41 5.34 11.71 4.05C12.01 2.75 9.64 1.10 6.41 0.36Z" fill="#E11438"></path></g><g transform="translate(60.40 77.46)"><path d="M5.91 0.00C2.60 0.12 -0.04 1.29 0.00 2.61C0.04 3.94 2.76 4.92 6.08 4.80C9.39 4.69 12.03 3.52 11.99 2.19C11.94 0.87 9.22 -0.10 5.91 0.00Z" fill="#E11438"></path></g><g transform="translate(68.24 71.14)"><path d="M5.07 0.59C1.91 1.56 -0.34 3.37 0.04 4.64C0.43 5.91 3.31 6.15 6.48 5.18C9.65 4.21 11.90 2.40 11.51 1.13C11.13 -0.13 8.24 -0.37 5.07 0.59Z" fill="#E11438"></path></g><g transform="translate(74.63 62.63)"><path d="M3.97 1.74C1.16 3.49 -0.54 5.83 0.15 6.95C0.86 8.07 3.70 7.56 6.51 5.81C9.32 4.05 11.03 1.72 10.33 0.59C9.63 -0.52 6.78 -0.01 3.97 1.74Z" fill="#E11438"></path></g><g transform="translate(79.09 52.84)"><path d="M2.69 3.04C0.43 5.47 -0.60 8.16 0.36 9.07C1.33 9.97 3.94 8.74 6.20 6.32C8.46 3.89 9.51 1.20 8.54 0.29C7.57 -0.60 4.95 0.62 2.69 3.04Z" fill="#E11438"></path></g><g transform="translate(81.27 42.58)"><path d="M1.40 4.29C-0.14 7.21 -0.46 10.09 0.70 10.71C1.87 11.33 4.08 9.46 5.64 6.54C7.19 3.61 7.51 0.74 6.34 0.11C5.17 -0.50 2.96 1.36 1.40 4.29Z" fill="#E11438"></path></g><g transform="translate(80.84 32.60)"><path d="M0.36 5.33C-0.38 8.56 0.05 11.41 1.35 11.71C2.64 12.01 4.29 9.63 5.03 6.41C5.78 3.18 5.34 0.32 4.05 0.02C2.75 -0.27 1.10 2.10 0.36 5.33Z" fill="#E11438"></path></g><g transform="translate(77.47 23.60)"><path d="M0.00 6.08C0.12 9.39 1.29 12.03 2.61 11.99C3.94 11.94 4.92 9.22 4.80 5.91C4.69 2.60 3.52 -0.04 2.19 0.00C0.87 0.04 -0.10 2.76 0.00 6.08Z" fill="#E11438"></path></g><g transform="translate(71.14 16.19)"><path d="M0.59 6.48C1.56 9.65 3.37 11.90 4.64 11.51C5.91 11.13 6.15 8.24 5.18 5.07C4.21 1.91 2.40 -0.34 1.13 0.04C-0.13 0.43 -0.37 3.31 0.59 6.48Z" fill="#E11438"></path></g>`

const CSS = `
.sv-925.sv-studio .columns { display: flex; justify-content: space-between; gap: 40px; }
.sv-925.sv-studio .intro { flex: 0 0 440px; }
.sv-925.sv-studio .intro > p { max-width: 400px; margin-top: 24px; color: #ababab; }
.sv-925.sv-studio .photo { display: block; width: 100%; height: 300px; margin-top: 40px; border-radius: 4px; object-fit: cover; }
.sv-925.sv-studio .stats { flex: 0 1 620px; }
.sv-925.sv-studio .stats li { display: flex; justify-content: space-between; gap: 32px; padding: 36px 0; }
.sv-925.sv-studio .stats li + li { border-top: 1px solid #39393b; }
.sv-925.sv-studio .stats strong { font: 600 160px/1 "Doto", monospace; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.sv-925.sv-studio .meta { flex: 0 0 220px; padding-top: 12px; }
.sv-925.sv-studio .meta svg { box-sizing: border-box; display: block; width: 32px; height: 32px; padding: 9px; border-radius: 50%; background: #39393b; }
.sv-925.sv-studio .meta h3 { margin-top: 8px; font: 500 16px/1.6 "Instrument Sans", sans-serif; letter-spacing: -.01em; }
.sv-925.sv-studio .meta p { margin-top: 8px; font-size: 14px; line-height: 1.5; color: #ababab; }
.sv-925.sv-studio .clients { margin-top: 64px; text-align: center; }
.sv-925.sv-studio .clients p { font-weight: 500; }
.sv-925.sv-studio .clients ul { display: flex; justify-content: space-between; align-items: center; gap: 24px 32px; margin-top: 32px; }
.sv-925.sv-studio .clients li { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 500; line-height: 1.2; }
.sv-925.sv-studio .clients img { display: block; width: auto; height: 28px; }
.sv-925.sv-studio .awards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 64px; }
.sv-925.sv-studio .awards li { display: flex; align-items: center; gap: 24px; padding: 24px; border-radius: 14px; background: #171819; }
.sv-925.sv-studio .laurel { position: relative; flex: 0 0 96px; height: 96px; }
.sv-925.sv-studio .laurel svg { display: block; width: 96px; height: 96px; overflow: visible; }
.sv-925.sv-studio .laurel span { position: absolute; inset: 0; display: grid; place-items: center; font: 600 25.6px/1 "Doto", monospace; letter-spacing: 0; }
.sv-925.sv-studio .awards h3 { font: 500 24px/1.2 "Instrument Sans", sans-serif; letter-spacing: -.02em; }
.sv-925.sv-studio .awards p { margin-top: 6px; color: #ababab; }
@container (max-width: 1160px) { .sv-925.sv-studio .stats strong { font-size: 112px; } .sv-925.sv-studio .intro { flex-basis: 40%; } }
@container (max-width: 1023px) { .sv-925.sv-studio .columns { flex-direction: column; } .sv-925.sv-studio .intro, .sv-925.sv-studio .stats { flex: none; width: 100%; } .sv-925.sv-studio .intro > p { max-width: 640px; } .sv-925.sv-studio .photo { height: 340px; } .sv-925.sv-studio .stats strong { font-size: 140px; } .sv-925.sv-studio .clients ul { flex-wrap: wrap; justify-content: center; gap: 28px 48px; } .sv-925.sv-studio .awards h3 { font-size: 20px; } .sv-925.sv-studio .awards li { gap: 16px; } }
@container (max-width: 600px) { .sv-925.sv-studio .photo { height: 220px; } .sv-925.sv-studio .stats li { flex-direction: column; gap: 8px; padding: 28px 0; } .sv-925.sv-studio .stats strong { font-size: 112px; } .sv-925.sv-studio .meta { flex: none; } .sv-925.sv-studio .clients { margin-top: 32px; } .sv-925.sv-studio .clients ul { gap: 24px 32px; } .sv-925.sv-studio .awards { grid-template-columns: minmax(0, 1fr); margin-top: 48px; } }
`

function Count({ value }: { value: string }) {
    const ref = useRef<HTMLElement>(null)
    const goal = parseInt(value, 10) || 0
    const [shown, setShown] = useState(goal)
    useEffect(() => {
        const el = ref.current
        if (!el || isCanvas() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let frame = 0
        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame)
            if (!entry.isIntersecting) return
            const start = performance.now()
            const tick = (now: number) => {
                const t = Math.min(1, (now - start) / 1400)
                setShown(Math.round(goal * (1 - Math.pow(1 - t, 3))))
                if (t < 1) frame = requestAnimationFrame(tick)
            }
            frame = requestAnimationFrame(tick)
        })
        observer.observe(el)
        return () => { observer.disconnect(); cancelAnimationFrame(frame) }
    }, [goal])
    return <strong ref={ref} aria-label={value}>{shown}{value.replace(/^\d+/, "")}</strong>
}

interface Client { name: string; logo?: { src: string; alt?: string }; both?: boolean }
interface Props { kicker?: string; title?: string; text?: string; stats?: string; photo?: { src: string; alt?: string }; clientsLabel?: string; clients?: Client[]; awards?: string; style?: CSSProperties }

/**
 * Who we are: intro and photo, numbers that count up, client logos and awards.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function IndustryStudio({ kicker = "Who we are", title, text, stats, photo, clientsLabel = "Among our clients:", clients = [], awards, style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-studio" style={style}>
            <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS + CSS }} />
            <div className="inner">
                <div className="columns">
                    <div className="intro">
                        <Head kicker={kicker} title={title} width={440} allRed />
                        <p data-r="">{text}</p>
                        {photo?.src && <img className="photo" data-r="" src={photo.src} alt={photo.alt || ""} loading="lazy" />}
                    </div>
                    <ul className="stats">
                        {rows(stats).map(([value, name, detail], i) => (
                            <li key={i} data-r="">
                                <Count value={value} />
                                <div className="meta">
                                    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h8v8M3 11l8-8" /></svg>
                                    <h3>{name}</h3>
                                    <p>{detail}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="clients" data-r="">
                    <p>{clientsLabel}</p>
                    <ul>{clients.map(({ name, logo, both }) => <li key={name}>{logo?.src && <img src={logo.src} alt={both ? "" : name} loading="lazy" />}{(!logo?.src || both) && name}</li>)}</ul>
                </div>
                <ul className="awards">
                    {rows(awards).map(([name, detail, badge], i) => (
                        <li key={i} data-r="" style={{ "--i": i } as CSSProperties}>
                            <div className="laurel" aria-hidden="true"><svg viewBox="0 0 96 96" fill="none" dangerouslySetInnerHTML={{ __html: LAUREL }} /><span>{badge || "1x"}</span></div>
                            <div><h3>{name}</h3><p>{detail}</p></div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

addPropertyControls(IndustryStudio, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Who we are" },
    title: { type: ControlType.String, title: "Title", description: "*italic*, **italic and red**" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    stats: { type: ControlType.String, title: "Numbers", displayTextArea: true, description: "One per line: 50+ | Title | Text" },
    photo: { type: ControlType.ResponsiveImage, title: "Photo" },
    clientsLabel: { type: ControlType.String, title: "Clients label", defaultValue: "Among our clients:" },
    clients: { type: ControlType.Array, title: "Clients", control: { type: ControlType.Object, controls: { name: { type: ControlType.String, title: "Name" }, logo: { type: ControlType.ResponsiveImage, title: "Logo" }, both: { type: ControlType.Boolean, title: "Show name too", defaultValue: false } } } },
    awards: { type: ControlType.String, title: "Awards", displayTextArea: true, description: "One per line: Award | Title won | Number in the laurel (1x if left out)" },
})
