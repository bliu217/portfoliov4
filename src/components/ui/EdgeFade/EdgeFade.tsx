/**
 * A Surface gradient over one edge of some content, showing that it carries on
 * past that edge (DESIGN.md "Edge Fade"). Decorative, and never takes the
 * pointer. Render it after the content, inside a `relative` container.
 *
 * - `size`: `lg` (64px deep, default) for scroll regions, `sm` (32px) for the
 *   marquee's sides.
 * - `corners`: `square` (default) inside a tile; `tile` where the container's
 *   own corners are tile corners, as in a scroll column.
 */
export interface EdgeFadeProps {
  side: "top" | "bottom" | "left" | "right";
  size?: "sm" | "lg";
  corners?: "square" | "tile";
  /** Whether the fade shows. Changes fade over 300ms. Defaults to `true`. */
  visible?: boolean;
}

const sides = {
  top: { edge: "inset-x-0 top-0 bg-linear-to-b", sm: "h-lg", lg: "h-2xl", tile: "rounded-t-tile" },
  bottom: {
    edge: "inset-x-0 bottom-0 bg-linear-to-t",
    sm: "h-lg",
    lg: "h-2xl",
    tile: "rounded-b-tile",
  },
  left: { edge: "inset-y-0 left-0 bg-linear-to-r", sm: "w-lg", lg: "w-2xl", tile: "rounded-l-tile" },
  right: {
    edge: "inset-y-0 right-0 bg-linear-to-l",
    sm: "w-lg",
    lg: "w-2xl",
    tile: "rounded-r-tile",
  },
} as const;

const EdgeFade = ({ side, size = "lg", corners = "square", visible = true }: EdgeFadeProps) => {
  const classes = sides[side];
  return (
    <div
      className={`pointer-events-none absolute from-surface/50 to-transparent transition-opacity duration-base
                  ${classes.edge} ${classes[size]} ${corners === "tile" ? classes.tile : ""}
                  ${visible ? "opacity-100" : "opacity-0"}`}
    />
  );
};

export default EdgeFade;
