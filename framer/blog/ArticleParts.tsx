import { useSyncExternalStore } from "react"
import { addPropertyControls, ControlType } from "framer"
import { type Cover } from "./BlogParts.tsx"

/** Facts read from the article's own text, for the line under the title. */
export interface Facts { minutes: number; updated: string; /** Who signs the article in its own first lines */ author: string }
const NONE: Facts = { minutes: 0, updated: "", author: "" }
let facts = NONE
const listeners = new Set<() => void>()
const subscribe = (run: () => void) => {
    listeners.add(run)
    return () => void listeners.delete(run)
}
export const setFacts = (next: Facts) => {
    if (next.minutes === facts.minutes && next.updated === facts.updated && next.author === facts.author) return
    facts = next
    listeners.forEach((run) => run())
}
export const clearFacts = () => setFacts(NONE)
export const useFacts = () => useSyncExternalStore(subscribe, () => facts, () => NONE)

const SMALL_WORDS = /^(and|or|of|for|the|a|an|in|to|by|vs\.?|with|&|that|your|you)$/i
/** Splits a title so its last idea can be red: what follows the colon, or the last words. A year stays white. */
export function splitTitle(title: string): [string, string, string] {
    const [, body = title, year = ""] = title.trim().match(/^(.*?)(\s*\(\d{4}\)|\s+(?:in\s+)?\d{4})?$/) || []
    const colon = body.indexOf(": ")
    const comma = body.lastIndexOf(", ")
    const words = body.split(" ")
    let from = Math.max(1, words.length - 2)
    while (from > 1 && SMALL_WORDS.test(words[from])) from--
    const tail = body.slice(comma + 2)
    const cut = colon > 0 ? colon + 2 : comma > 0 && /^(?!and |or )[^()]*$/i.test(tail) && tail.split(" ").length <= 5 ? comma + 2 : words.slice(0, from).join(" ").length + 1
    return [body.slice(0, cut), body.slice(cut), year]
}

/** The real shape of a Framer picture, read from its address. */
export const shapeOf = (src = "") => {
    const width = Number(src.match(/[?&]width=(\d+)/)?.[1])
    const height = Number(src.match(/[?&]height=(\d+)/)?.[1])
    return width && height ? width / height : 10 / 7
}

export const coversControl = {
    type: ControlType.Array,
    title: "Pictures",
    description: "The same pictures as on the blog page's cards. Articles take turns with them.",
    control: {
        type: ControlType.Object,
        controls: {
            image: { type: ControlType.ResponsiveImage, title: "Picture" },
            about: { type: ControlType.String, title: "Alt text" },
            article: { type: ControlType.String, title: "Only for", placeholder: "Article slug", description: "This article always gets this picture." },
        },
    },
} as const
export const altOf = (cover?: Cover) => cover?.about || cover?.image?.alt || ""

/**
 * Shared parts of the article page. Not for use on the canvas.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function ArticleParts() {
    return null
}
addPropertyControls(ArticleParts, { note: { type: ControlType.String, title: "Note", defaultValue: "Shared code of the article page" } })
