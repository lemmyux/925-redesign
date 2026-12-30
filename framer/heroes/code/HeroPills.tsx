import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

const EASE = "500ms cubic-bezier(0.45,0,0.55,1)"
const HEIGHT = 28
const CAP = HEIGHT / 2

// Glass, same as every pill: black at 20%, a soft blur and a hairline of light at the top left and bottom right.
const CSS = `
.hero-pills-925 { background: rgba(0,0,0,.2); box-shadow: inset 1px 1px 0 -.35px rgba(255,255,255,.4), inset -1px -1px 0 -.35px rgba(255,255,255,.28); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
.hero-pills-925 .row { position: absolute; top: 0; bottom: 0; left: 0; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.hero-pills-925 .short { display: none; }
.hero-pills-925 .all { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 599px) { .hero-pills-925 .has-short .full { display: none; } .hero-pills-925 .has-short .short { display: inline; } }
`

const ICONS = {
    award: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
            <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
            <circle cx="12" cy="8" r="6" />
        </svg>
    ),
    star: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" style={{ flex: "none" }}>
            <path d="M12 2.5l2.94 5.95 6.56.95-4.75 4.63 1.12 6.54L12 17.48l-5.87 3.09 1.12-6.54L2.5 9.4l6.56-.95z" />
        </svg>
    ),
}

/** Picture that tells the browser how far to bend the background: nothing in the middle, more towards the edge. */
function lensMap(part: "left" | "middle" | "right") {
    const canvas = document.createElement("canvas")
    canvas.width = part === "middle" ? 1 : CAP
    canvas.height = HEIGHT
    const context = canvas.getContext("2d")
    if (!context) return ""
    const image = context.createImageData(canvas.width, HEIGHT)
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < canvas.width; x++) {
            const dx = part === "left" ? x + 0.5 - CAP : part === "right" ? x + 0.5 : 0
            const dy = y + 0.5 - CAP
            const distance = Math.hypot(dx, dy) || 1
            const edge = Math.min(distance / CAP, 1)
            const push = 1 - Math.sqrt(1 - edge * edge)
            const i = (y * canvas.width + x) * 4
            image.data[i] = Math.round(128 - (dx / distance) * push * 127)
            image.data[i + 1] = Math.round(128 - (dy / distance) * push * 127)
            image.data[i + 2] = 128
            image.data[i + 3] = 255
        }
    }
    context.putImageData(image, 0, 0)
    return canvas.toDataURL()
}

interface Pill {
    icon: "award" | "star"
    label: string
    short?: string
}

const PILLS: Pill[] = [
    { icon: "award", label: "Best AI SaaS UI/UX Design Studio by Acquisition International", short: "Best AI SaaS UI/UX Design Studio" },
    { icon: "award", label: "Web Design Agency of the Year, Corporate LiveWire Global Awards 2026/27", short: "Web Design Agency of the Year 2026/27" },
    { icon: "award", label: "Winner: The SaaS-ies 2026" },
    { icon: "star", label: "Rated 5.0/5 on Clutch" },
]

interface Props {
    pills?: Pill[]
    seconds?: number
    font?: CSSProperties
    style?: CSSProperties
}

/**
 * Glass pill that changes from one award to the next: the new line comes down from above, the old one
 * leaves below, and the pill grows or shrinks to fit.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function HeroPills({ pills = PILLS, seconds = 3, font, style }: Props) {
    const box = useRef<HTMLDivElement>(null)
    const rows = useRef<(HTMLSpanElement | null)[]>([])
    const id = `pill-glass-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
    const isStatic = useIsStaticRenderer()
    const [active, setActive] = useState(0)
    const [moved, setMoved] = useState(false)
    const [widths, setWidths] = useState<number[] | null>(null)
    const [lens, setLens] = useState<{ left: string; middle: string; right: string } | null>(null)
    const [size, setSize] = useState(0)
    const count = pills.length
    const current = active % Math.max(1, count)
    const previous = (current - 1 + count) % Math.max(1, count)

    // The pill follows the width of the line it shows.
    useEffect(() => {
        let gone = false
        const measure = () => {
            if (gone) return
            const next = rows.current.slice(0, count).map((row) => Math.ceil(row?.getBoundingClientRect().width ? row.offsetWidth + 0.5 : 0))
            if (next.some((width) => width > 0)) setWidths((old) => (old && old.length === next.length && old.every((width, i) => width === next[i]) ? old : next))
        }
        measure()
        document.fonts?.ready.then(measure)
        const observer = new ResizeObserver(measure)
        rows.current.slice(0, count).forEach((row) => row && observer.observe(row))
        return () => {
            gone = true
            observer.disconnect()
        }
    }, [pills, count])

    useEffect(() => {
        if (isStatic || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const timer = setInterval(() => {
            if (document.hidden) return
            setMoved(true)
            setActive((old) => (old + 1) % count)
        }, Math.max(1, seconds) * 1000)
        return () => clearInterval(timer)
    }, [isStatic, count, seconds])

    // Only Chrome, Edge and other Chromium browsers can bend the background. The rest keep the frosted glass.
    useEffect(() => {
        const node = box.current
        const brands = (navigator as any).userAgentData?.brands as { brand: string }[] | undefined
        if (!node || !brands?.some(({ brand }) => brand === "Chromium")) return
        setLens({ left: lensMap("left"), middle: lensMap("middle"), right: lensMap("right") })
        const observer = new ResizeObserver(() => setSize(node.offsetWidth))
        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    if (!count) return null
    const bent = lens && size > HEIGHT
    return (
        <div
            ref={box}
            className="hero-pills-925"
            style={{ ...style, position: "relative", display: "inline-flex", alignItems: "center", boxSizing: "border-box", width: "max-content", maxWidth: "100%", height: HEIGHT, padding: "0 12px 0 8px", borderRadius: 100, color: "#fcfcfc", fontFamily: '"Geist", "Instrument Sans", sans-serif', fontSize: 14, lineHeight: 1.2, letterSpacing: "-0.02em", ...font, ...(bent ? { backdropFilter: `url(#${id}) blur(2px)` } : null) }}
        >
            <style>{CSS}</style>
            {bent && (
                <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                    <filter id={id} x="0" y="0" width={size} height={HEIGHT} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feImage href={lens.left} x="0" y="0" width={CAP} height={HEIGHT} preserveAspectRatio="none" result="left" />
                        <feImage href={lens.middle} x={CAP} y="0" width={size - HEIGHT} height={HEIGHT} preserveAspectRatio="none" result="middle" />
                        <feImage href={lens.right} x={size - CAP} y="0" width={CAP} height={HEIGHT} preserveAspectRatio="none" result="right" />
                        <feMerge result="map">
                            <feMergeNode in="left" />
                            <feMergeNode in="middle" />
                            <feMergeNode in="right" />
                        </feMerge>
                        <feDisplacementMap in="SourceGraphic" in2="map" scale={18} xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </svg>
            )}
            <span aria-hidden="true" style={{ position: "relative", display: "block", height: HEIGHT, overflow: "hidden", width: widths?.[current] || undefined, transition: moved ? `width ${EASE}` : undefined }}>
                {/* Holds the size until the lines are measured. */}
                <span className={pills[0].short ? "has-short" : undefined} style={{ visibility: "hidden", display: "flex", height: HEIGHT, alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
                    {ICONS[pills[0].icon] || ICONS.award}
                    <span className="full">{pills[0].label}</span>
                    {pills[0].short && <span className="short">{pills[0].short}</span>}
                </span>
                {pills.map((pill, i) => {
                    const on = i === current
                    const leaving = moved && i === previous
                    return (
                        <span
                            key={i}
                            ref={(node) => {
                                rows.current[i] = node
                            }}
                            className={pill.short ? "row has-short" : "row"}
                            style={{ transform: `translateY(${on ? 0 : leaving ? 100 : -100}%)`, opacity: on ? 1 : 0, transition: moved && (on || leaving) ? `transform ${EASE}, opacity ${EASE}` : undefined }}
                        >
                            {ICONS[pill.icon] || ICONS.award}
                            <span className="full">{pill.label}</span>
                            {pill.short && <span className="short">{pill.short}</span>}
                        </span>
                    )
                })}
            </span>
            <span className="all">{pills.map((pill) => pill.label).join(". ")}</span>
        </div>
    )
}

addPropertyControls(HeroPills, {
    pills: {
        type: ControlType.Array,
        title: "Pills",
        control: {
            type: ControlType.Object,
            controls: {
                icon: { type: ControlType.Enum, title: "Icon", options: ["award", "star"], optionTitles: ["Award", "Star"], defaultValue: "award" },
                label: { type: ControlType.String, title: "Label", defaultValue: "Award name" },
                short: { type: ControlType.String, title: "On phones", description: "Shorter text for phones. Leave empty to use the same one.", defaultValue: "" },
            },
        },
        defaultValue: PILLS,
    },
    seconds: { type: ControlType.Number, title: "Change every", defaultValue: 3, min: 1, max: 15, step: 0.5, unit: "s" },
    // @ts-ignore the extended font control
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 14, lineHeight: "1.2em", letterSpacing: "-0.02em" } },
})
