import React from "react";

interface TileProps {
  /** The title's heading level. Changes semantics only, never its look. */
  titleAs?: "h1" | "h2" | "h3";
  /**
   * Lays out the tile itself: its size, the gap between title and body, where
   * they align in it (`justify-center items-center`), and whether its text
   * wraps (`whitespace-nowrap`). Never styles its internals.
   */
  className?: string;
  /**
   * - `default`: 24px on every screen.
   * - `compact`: 16px below `lg`, for a tile that shares the narrow column with
   *   something beside it (a Timeline's cards).
   */
  padding?: "default" | "compact";
}

interface ContentTileProps extends TileProps {
  variant?: "content";
  title?: string;
  children: React.ReactNode;
  /** The body takes the height left under the title, as a flex column. */
  fill?: boolean;
}

interface LabelTileProps extends TileProps {
  variant: "label";
  title: string;
  children?: never;
  fill?: never;
}

/**
 * The base tile container (DESIGN.md "Bento Tile").
 * - `content` (default): the body, with an optional `title` above it. Add
 *   `fill` when the body should stretch to the tile's height (artwork).
 * - `label`: a lone, centered title and no body ("Vancouver").
 */
export type BentoProps = ContentTileProps | LabelTileProps;

const BentoBox = ({
  variant = "content",
  title,
  titleAs: Title = "h2",
  children,
  fill = false,
  padding = "default",
  className = "",
}: BentoProps) => {
  const isLabel = variant === "label";

  return (
    <div
      className={`bento-component ${padding === "compact" ? "bento-component-compact" : ""} ${isLabel ? "justify-center items-center" : "flex-col"} ${className}`}
    >
      {title ? <Title className="font-bold text-headline">{title}</Title> : null}
      {isLabel ? null : (
        <div className={`font-medium ${fill ? "flex flex-col flex-1 min-h-0" : ""}`}>
          {children}
        </div>
      )}
    </div>
  );
};

export default BentoBox;
