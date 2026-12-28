import { forwardRef, useEffect, useRef, type ComponentType } from "react"
import { industriesOf, monthOf, PER_PAGE, results, setBlog, topicsOf, useBlog, whole, type Post } from "./BlogParts.tsx"

const GRID = `
.bl-list { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto !important; gap: 0 24px !important; height: auto !important; align-items: start; }
.bl-list > * { display: none !important; height: auto !important; }
@media (max-width: 1199px) { .bl-list { column-gap: 16px !important; } }
@media (max-width: 809px) { .bl-list { grid-template-columns: minmax(0, 1fr) !important; } }
`

/** For the CMS list of all articles: every article is in the page, and only the ones on the current page show. */
export function withBlogList(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<HTMLElement, any>(function BlogList(props, outer) {
        const ref = useRef<HTMLElement | null>(null)
        const state = useBlog(whole)
        useEffect(() => {
            const list = ref.current
            if (!list) return
            const read = () => {
                const posts: Post[] = []
                let pictures = 0
                ;[...list.children].forEach((item, i) => {
                    const card = item.querySelector<HTMLElement>("article[data-title]")
                    if (!card) return
                    const { title = "", slug = "", date, cover, covers } = card.dataset
                    pictures = Number(covers)
                    posts.push({ title, slug, month: monthOf(date), industries: industriesOf(title), topics: topicsOf(title), place: i + 1, cover: Number(cover) })
                })
                if (posts.length) setBlog({ posts, pictures })
            }
            read()
            // The CMS items can arrive after the list itself.
            const observer = new MutationObserver(read)
            observer.observe(list, { childList: true })
            return () => observer.disconnect()
        }, [])
        const show = state.posts.length ? results(state).shown.map((p) => `.bl-list > :nth-child(${p.place})`).join(",") : `.bl-list > :nth-child(n+2):nth-child(-n+${PER_PAGE + 1})`
        return (
            <>
                <style dangerouslySetInnerHTML={{ __html: `${GRID}${show ? `${show} { display: block !important; }` : ""}` }} />
                <Component
                    {...props}
                    className={`${props.className || ""} bl-list`}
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
