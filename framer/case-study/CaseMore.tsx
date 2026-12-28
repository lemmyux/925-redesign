import { type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"
import { CASE_CSS, setCases, STEP, totalOf, two, useCases, useReveal } from "./CaseParts.tsx"

const CSS = `
.cs-more { padding-top: 32px; }
.cs-more .row { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 50px; }
.cs-more .left { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; }
.cs-more .count { font-size: 40px; line-height: 1.2; white-space: nowrap; }
.cs-more .small { color: #ababab; }
@container (max-width: 600px) { .cs-more .count { font-size: 32px; } }
`

/**
 * How many projects are shown, and the "Load more" button.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1140
 */
export default function CaseMore({ label = "Projects shown", button = "Load more", total = 16, style }: { label?: string; button?: string; total?: number; style?: CSSProperties }) {
    const ref = useReveal<HTMLDivElement>()
    const state = useCases()
    const all = totalOf(state, total)
    const shown = Math.min(all, state.first + state.shown)
    return (
        <div ref={ref} className="cs-925 cs-more" style={style}>
            <style dangerouslySetInnerHTML={{ __html: CASE_CSS + CSS }} />
            <div className="row" data-r="">
                <div className="left" role="status"><span className="n count">{two(shown)} / {two(all)}</span><span className="small">{label}</span></div>
                {shown < all && <button type="button" className="button white" aria-controls="more-projects" onClick={() => setCases({ shown: state.shown + STEP })}>{button}</button>}
            </div>
        </div>
    )
}

addPropertyControls(CaseMore, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Projects shown" },
    button: { type: ControlType.String, title: "Button", defaultValue: "Load more" },
    total: { type: ControlType.Number, title: "Projects", defaultValue: 16, step: 1, displayStepper: true, description: "Used until the page has counted the CMS projects." },
})
