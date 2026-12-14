import React from "react";

/**
 * The base tile container (DESIGN.md "Bento Tile").
 * - With `children`: `title` sits above the body content.
 * - Without `children`: a centered, title-only label tile ("Vancouver").
 */
export interface BentoProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

const BentoBox = ({ title, children, className }: BentoProps) => {
  return (
    <>
      {children ? (
        <div className={`bento-component flex-col ${className}`}>
          {title ? (
            <div className="font-bold text-[1.5rem] sm:text-[2rem]">{title}</div>
          ) : null}

          <div className="font-medium">{children}</div>
        </div>
      ) : (
        <div
          className={`bento-component heading justify-center items-center ${className}`}
        >
          {title ? (
            <div className="font-bold text-[1.5rem] sm:text-[2rem]">{title}</div>
          ) : null}
        </div>
      )}
    </>
  );
};

export default BentoBox;
