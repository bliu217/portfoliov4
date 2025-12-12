import React from "react";

interface BentoProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

const BentoBox = ({ title, children, className }: BentoProps) => {
  return (
    <>
      {children ? (
        <div className={`bento-component flex-col ${className}`}>
          {title ? <div className="heading">{title}</div> : null}

          <div className="font-medium">{children}</div>
        </div>
      ) : (
        <div
          className={`bento-component heading justify-center items-center ${className}`}
        >
          {title}
        </div>
      )}
    </>
  );
};

export default BentoBox;
