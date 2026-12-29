// The glass look shared by every pill on the site, same as in the design: black at 20%, a soft blur
// and a hairline of light at the top left and bottom right that fades out at the other two corners.
// Nothing white inside. Pills made of normal Framer layers use the same fill, background blur and shadows.
export const GLASS_TINT = "linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.2))"

export const GLASS = `border: 0; border-radius: 999px; background: ${GLASS_TINT}; box-shadow: inset 1px 1px 0 -.35px rgba(255,255,255,.4), inset -1px -1px 0 -.35px rgba(255,255,255,.28); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px);`
