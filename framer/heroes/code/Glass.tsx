// The glass look shared by every pill on the site: a see-through tint, a blurred background
// and a light rim that is brightest at the top left and bottom right.
// Pills made of normal Framer layers use the same values as fill, background blur and shadows.
export const GLASS_TINT = "linear-gradient(135deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,.05) 45%, rgba(255,255,255,.1) 100%)"

export const GLASS = `border: 0; border-radius: 999px; background: ${GLASS_TINT}; box-shadow: inset 1px 1px .5px rgba(255,255,255,.45), inset -1px -1px .5px rgba(255,255,255,.3), inset 0 0 0 1px rgba(255,255,255,.1), inset 0 0 8px rgba(255,255,255,.08); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);`
