import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"

const LEAVES = "M14.21 30.43C13 30.71 12.11 31.33 12.23 31.81C12.34 32.3 13.41 32.46 14.62 32.18C15.83 31.9 16.72 31.28 16.61 30.8C16.5 30.32 15.42 30.15 14.21 30.43ZM11.12 29.03C9.88 28.99 8.86 29.36 8.84 29.85C8.83 30.35 9.82 30.79 11.06 30.83C12.3 30.87 13.32 30.51 13.34 30.01C13.36 29.51 12.36 29.07 11.12 29.03ZM8.5 26.88C7.31 26.52 6.23 26.61 6.08 27.08C5.94 27.56 6.78 28.24 7.97 28.6C9.16 28.96 10.24 28.87 10.38 28.4C10.53 27.92 9.69 27.24 8.5 26.88ZM6.52 24.12C5.47 23.46 4.4 23.27 4.14 23.69C3.87 24.11 4.51 24.99 5.57 25.64C6.62 26.3 7.69 26.49 7.95 26.07C8.21 25.65 7.57 24.78 6.52 24.12ZM5.33 20.94C4.48 20.04 3.5 19.57 3.13 19.91C2.77 20.25 3.16 21.26 4.01 22.17C4.86 23.08 5.84 23.54 6.2 23.2C6.56 22.86 6.17 21.85 5.33 20.94ZM4.99 17.56C4.41 16.47 3.58 15.77 3.14 16C2.7 16.24 2.82 17.31 3.4 18.41C3.99 19.51 4.81 20.21 5.25 19.97C5.69 19.74 5.57 18.66 4.99 17.56ZM5.54 14.21C5.26 13 4.65 12.11 4.16 12.23C3.68 12.34 3.51 13.41 3.79 14.62C4.07 15.83 4.69 16.72 5.17 16.61C5.66 16.5 5.82 15.42 5.54 14.21ZM6.94 11.12C6.99 9.88 6.62 8.86 6.12 8.84C5.63 8.83 5.19 9.82 5.14 11.06C5.1 12.3 5.47 13.32 5.97 13.34C6.46 13.36 6.9 12.36 6.94 11.12ZM9.1 8.5C9.46 7.31 9.37 6.23 8.89 6.08C8.42 5.94 7.74 6.78 7.38 7.97C7.01 9.16 7.1 10.24 7.58 10.39C8.05 10.53 8.73 9.69 9.1 8.5ZM21.76 30.43C20.55 30.15 19.48 30.32 19.37 30.8C19.25 31.28 20.15 31.9 21.36 32.18C22.57 32.46 23.64 32.3 23.75 31.81C23.86 31.33 22.97 30.71 21.76 30.43ZM24.85 29.03C23.61 29.07 22.62 29.51 22.64 30.01C22.65 30.51 23.67 30.87 24.91 30.83C26.15 30.79 27.15 30.35 27.13 29.85C27.11 29.36 26.09 28.99 24.85 29.03ZM27.48 26.88C26.29 27.24 25.44 27.92 25.59 28.4C25.73 28.87 26.81 28.96 28 28.6C29.19 28.24 30.03 27.56 29.89 27.08C29.74 26.61 28.66 26.52 27.48 26.88ZM29.45 24.12C28.4 24.78 27.76 25.65 28.02 26.07C28.29 26.49 29.35 26.3 30.41 25.64C31.46 24.99 32.1 24.11 31.84 23.69C31.57 23.27 30.51 23.46 29.45 24.12ZM30.65 20.94C29.8 21.85 29.41 22.86 29.77 23.2C30.14 23.54 31.12 23.08 31.96 22.17C32.81 21.26 33.2 20.25 32.84 19.91C32.48 19.57 31.5 20.04 30.65 20.94ZM30.98 17.56C30.4 18.66 30.28 19.74 30.72 19.97C31.16 20.21 31.99 19.51 32.57 18.41C33.15 17.31 33.27 16.23 32.83 16C32.39 15.77 31.57 16.47 30.98 17.56ZM30.43 14.21C30.15 15.42 30.32 16.5 30.8 16.61C31.28 16.72 31.9 15.83 32.18 14.62C32.46 13.41 32.3 12.34 31.81 12.23C31.33 12.11 30.71 13 30.43 14.21ZM29.03 11.12C29.08 12.36 29.51 13.36 30.01 13.34C30.51 13.32 30.87 12.3 30.83 11.06C30.79 9.82 30.35 8.83 29.85 8.84C29.36 8.86 28.99 9.88 29.03 11.12ZM26.88 8.5C27.24 9.69 27.92 10.53 28.4 10.39C28.87 10.24 28.96 9.16 28.6 7.97C28.24 6.78 27.56 5.94 27.08 6.08C26.61 6.23 26.52 7.31 26.88 8.5Z"
const STEMS = "M14.42 31.31A13.79 13.79 0 0 1 8.24 8.24M21.56 31.31A13.79 13.79 0 0 0 27.74 8.24"
const FIVE = "M8.82 14.29h.75v.75h-.75zM9.92 14.29h.75v.75h-.75zM11.02 14.29h.75v.75h-.75zM12.12 14.29h.75v.75h-.75zM13.22 14.29h.75v.75h-.75zM8.82 15.39h.75v.75h-.75zM8.82 16.49h.75v.75h-.75zM11.02 16.49h.75v.75h-.75zM12.12 16.49h.75v.75h-.75zM8.82 17.59h.75v.75h-.75zM9.92 17.59h.75v.75h-.75zM13.22 17.59h.75v.75h-.75zM13.22 18.69h.75v.75h-.75zM8.82 19.79h.75v.75h-.75zM13.22 19.79h.75v.75h-.75zM9.92 20.89h.75v.75h-.75zM11.02 20.89h.75v.75h-.75zM12.12 20.89h.75v.75h-.75zM17.17 19.79h.75v.75h-.75zM16.07 20.89h.75v.75h-.75zM17.17 20.89h.75v.75h-.75zM18.27 20.89h.75v.75h-.75zM17.17 21.99h.75v.75h-.75zM23.33 14.29h.75v.75h-.75zM22.23 15.39h.75v.75h-.75zM24.43 15.39h.75v.75h-.75zM21.13 16.49h.75v.75h-.75zM25.53 16.49h.75v.75h-.75zM21.13 17.59h.75v.75h-.75zM25.53 17.59h.75v.75h-.75zM21.13 18.69h.75v.75h-.75zM25.53 18.69h.75v.75h-.75zM22.23 19.79h.75v.75h-.75zM24.43 19.79h.75v.75h-.75zM23.33 20.89h.75v.75h-.75z"

// Glass: a dark see-through pill with a light rim, brightest at the top left and bottom right.
const CSS = `
.hero-badge-925 { background: linear-gradient(135deg, rgba(255,255,255,.1) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,.05) 100%), rgba(0,0,0,.2); box-shadow: inset 0 0 10px rgba(255,255,255,.1), inset 0 1px 6px rgba(255,255,255,.08); -webkit-backdrop-filter: blur(4px) saturate(1.15); backdrop-filter: blur(4px) saturate(1.15); }
.hero-badge-925::before { content: ""; position: absolute; inset: 0; padding: 1px; border-radius: inherit; pointer-events: none; background: linear-gradient(115deg, rgba(252,252,252,.8) 0%, rgba(252,252,252,.4) 14%, rgba(252,252,252,.16) 50%, rgba(252,252,252,.36) 86%, rgba(252,252,252,.75) 100%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
`

const DEPTH = 20
const BEND = 36

/** Picture that tells the browser how far to bend the background: nothing in the middle, more towards the edge. */
function lensMap(width: number, height: number) {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d")
    if (!context) return ""
    const image = context.createImageData(width, height)
    const radius = height / 2
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const px = x + 0.5
            const py = y + 0.5 - radius
            const nearest = Math.min(Math.max(px, radius), width - radius)
            const dx = px - nearest
            const distance = Math.hypot(dx, py) || 1
            const edge = Math.min(Math.max(1 - (radius - distance) / DEPTH, 0), 1)
            const push = 1 - Math.sqrt(1 - edge * edge)
            const i = (y * width + x) * 4
            image.data[i] = Math.round(128 - (dx / distance) * push * 127)
            image.data[i + 1] = Math.round(128 - (py / distance) * push * 127)
            image.data[i + 2] = 128
            image.data[i + 3] = 255
        }
    }
    context.putImageData(image, 0, 0)
    return canvas.toDataURL()
}

interface Props {
    label?: string
    font?: CSSProperties
    style?: CSSProperties
}

/**
 * Award pill: a laurel with 5.0 inside, next to the name of the award.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function HeroBadge({ label = "Best AI SaaS & Web3 UI/UX Studio’26", font, style }: Props) {
    const ref = useRef<HTMLDivElement>(null)
    const id = `badge-glass-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
    const [lens, setLens] = useState<{ map: string; width: number; height: number } | null>(null)

    // Only Chrome, Edge and other Chromium browsers can bend the background. The rest keep the frosted glass.
    useEffect(() => {
        const node = ref.current
        const brands = (navigator as any).userAgentData?.brands as { brand: string }[] | undefined
        if (!node || !brands?.some(({ brand }) => brand === "Chromium")) return
        const measure = () => {
            const width = node.offsetWidth
            const height = node.offsetHeight
            if (width && height) setLens((old) => (old && old.width === width && old.height === height ? old : { map: lensMap(width, height), width, height }))
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            className="hero-badge-925"
            style={{ ...style, position: "relative", display: "inline-flex", alignItems: "center", gap: 4, boxSizing: "border-box", width: "max-content", maxWidth: "100%", minHeight: 54, padding: "8px 18px 8px 17px", borderRadius: 100, ...(lens?.map ? { backdropFilter: `url(#${id}) blur(1.5px) saturate(1.15)` } : null) }}
        >
            <style>{CSS}</style>
            {lens?.map && (
                <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                    <filter id={id} x="0" y="0" width={lens.width} height={lens.height} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feImage href={lens.map} x="0" y="0" width={lens.width} height={lens.height} preserveAspectRatio="none" result="map" />
                        <feDisplacementMap in="SourceGraphic" in2="map" scale={BEND} xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </svg>
            )}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="#fff" aria-hidden="true" style={{ flex: "none" }}>
                <path d={STEMS} fill="none" stroke="#fff" strokeWidth={0.68} />
                <path d={LEAVES} />
                <path d={FIVE} />
            </svg>
            <span style={{ fontFamily: '"Geist", "Instrument Sans", sans-serif', fontSize: 14, lineHeight: 1.2, letterSpacing: "-0.02em", ...font, color: "#fcfcfc" }}>{label}</span>
        </div>
    )
}

addPropertyControls(HeroBadge, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Best AI SaaS & Web3 UI/UX Studio’26" },
    // @ts-ignore the extended font control
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 14, lineHeight: "1.2em", letterSpacing: "-0.02em" } },
})
