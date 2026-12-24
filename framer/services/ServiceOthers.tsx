import { type CSSProperties, type ComponentProps } from "react"
import { addPropertyControls, ControlType } from "framer"
import { Go, Head, SERVICE_CSS, useReveal } from "./ServiceParts.tsx"
import ServicesIndex from "./ServicesIndex.tsx"

const CSS = `
.sv-925.sv-others .top { position: relative; padding-bottom: 72px; border-bottom: 1px solid #39393b; }
.sv-925.sv-others .top > p { max-width: 560px; margin-top: 24px; color: #ababab; }
.sv-925.sv-others .count { position: absolute; right: 0; bottom: 60px; font: 600 96px/1 "Doto", monospace; letter-spacing: -.03em; }
.sv-925.sv-others .list { margin-top: 56px; }
@container (max-width: 1023px) { .sv-925.sv-others .top { padding-bottom: 48px; } .sv-925.sv-others .count { bottom: 40px; font-size: 64px; } .sv-925.sv-others .top > p { max-width: 460px; } }
@container (max-width: 600px) { .sv-925.sv-others .count { position: static; display: block; margin-top: 24px; font-size: 48px; } .sv-925.sv-others .list { margin-top: 32px; } }
`

type Service = NonNullable<ComponentProps<typeof ServicesIndex>["services"]>[number]
interface Props { kicker?: string; title?: string; text?: string; current?: string; services?: Service[]; style?: CSSProperties }

/**
 * The other services: the list from the home page without the service the visitor is reading.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function ServiceOthers({ kicker = "Other services", title, text, current, services = [], style }: Props) {
    const ref = useReveal<HTMLElement>()
    if (!title) return null
    return (
        <section ref={ref} className="sv-925 sv-others" style={style}>
            <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS }} />
            <div className="inner">
                <div className="top">
                    <Head kicker={kicker} title={title} accent width={960} />
                    <p data-r="">{text}</p>
                    <span className="count" data-r="" aria-hidden="true">({String(services.length).padStart(2, "0")})</span>
                </div>
                <div className="list"><ServicesIndex services={services} current={current} start={2} action={<Go to="#book-call" className="button red">Book a session</Go>} /></div>
            </div>
        </section>
    )
}

const picture = (title: string) => ({ type: ControlType.ResponsiveImage, title }) as const

addPropertyControls(ServiceOthers, {
    kicker: { type: ControlType.String, title: "Label", defaultValue: "Other services" },
    title: { type: ControlType.String, title: "Title", description: "Put *asterisks* around the italic part" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true },
    current: { type: ControlType.String, title: "Hide", description: "Name of the service this page is about" },
    services: {
        type: ControlType.Array,
        title: "Services",
        control: {
            type: ControlType.Object,
            controls: {
                name: { type: ControlType.String, title: "Name" },
                text: { type: ControlType.String, title: "Text", displayTextArea: true },
                tags: { type: ControlType.String, title: "Tags", description: "Separate with commas" },
                link: { type: ControlType.Link, title: "Link" },
                picture1: picture("Picture 1"),
                picture2: picture("Picture 2"),
                picture3: picture("Picture 3"),
            },
        },
    },
})
