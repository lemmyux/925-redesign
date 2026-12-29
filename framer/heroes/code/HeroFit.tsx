import { forwardRef, type ComponentType } from "react"

// The hero always fills the window. The copy and the client logos are anchored to its bottom
// edge, so the picture gets the extra room on tall windows.
const CSS = `
.hero-fit-925 { min-height: 100vh !important; min-height: 100svh !important; justify-content: flex-end !important; }
`

/** Put on the "925 Hero" frame: fills the window and keeps the copy and logos at the bottom. */
export function withHeroFit(Component): ComponentType {
    return forwardRef((props: any, ref: any) => (
        <>
            <style>{CSS}</style>
            <Component {...props} ref={ref} className={[props.className, "hero-fit-925"].filter(Boolean).join(" ")} />
        </>
    ))
}
