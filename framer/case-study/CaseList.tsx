import { forwardRef, useEffect, useRef, type ComponentType } from "react"
import { setCases, useCases } from "./CaseParts.tsx"

const GRID = `
.cs-list { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto !important; gap: 24px !important; height: auto !important; align-items: stretch; }
.cs-list > * { display: none !important; height: auto !important; }
.cs-list > * > * { height: 100% !important; }
@media (max-width: 1199px) { .cs-list { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 16px !important; } }
@media (max-width: 809px) { .cs-list { grid-template-columns: minmax(0, 1fr) !important; } }
`

/** For the CMS list: every other project is in the page, and "Load more" shows them step by step. */
export function withCaseList(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<HTMLElement, any>(function CaseList(props, outer) {
        const ref = useRef<HTMLElement | null>(null)
        const { featured, others, shown } = useCases()
        const taken = featured.join("|")
        useEffect(() => {
            const list = ref.current
            if (!list) return
            const read = () => {
                const skip = taken.split("|")
                const found = [...list.children].flatMap((item, i) => {
                    const slug = item.querySelector<HTMLElement>("[data-slug]")?.dataset.slug
                    // Places in the list, from 1, for the style rule below.
                    return slug && !skip.includes(slug) ? [String(i + 1)] : []
                })
                if (found.length) setCases({ others: found })
            }
            read()
            // The CMS items can arrive after the list itself.
            const observer = new MutationObserver(read)
            observer.observe(list, { childList: true })
            return () => observer.disconnect()
        }, [taken])
        const show = others.slice(0, shown).map((place) => `.cs-list > :nth-child(${place})`).join(",")
        return (
            <>
                <style dangerouslySetInnerHTML={{ __html: `${GRID}${show ? `${show} { display: block !important; } .cs-list { padding-top: 24px !important; }` : ""}` }} />
                <Component
                    {...props}
                    id="more-projects"
                    className={`${props.className || ""} cs-list`}
                    ref={(el: HTMLElement | null) => {
                        ref.current = el
                        if (typeof outer === "function") outer(el)
                        else if (outer) outer.current = el
                    }}
                />
            </>
        )
    })
}
