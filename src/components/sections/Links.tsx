"use client";
import React, { useState } from "react";
import BentoBox from "@/components/ui/BentoBox";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileLines, faAt } from "@fortawesome/free-solid-svg-icons";

const Links = () => {
  const [toast, setToast] = useState(false);

  return (
    <BentoBox>
      <div className="flex justify-center px-md gap-sm">
        <a
          href="https://github.com/bliu217"
          target="blank"
          className="group relative transition-opacity duration-100 ease-in"
        >
          <FontAwesomeIcon
            icon={faGithub}
            className="text-icon-lg text-ink-muted group-hover:text-ink"
          />
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-xs px-xs py-2xs text-label bg-surface text-ink rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            GitHub
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/bernardliu217/"
          target="blank"
          className="group relative transition-opacity duration-100 ease-in"
        >
          <FontAwesomeIcon
            icon={faLinkedin}
            className="text-icon-lg text-ink-muted group-hover:text-ink"
          />
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-xs px-xs py-2xs text-label bg-surface text-ink rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            LinkedIn
          </span>
        </a>
        <a
          href="https://drive.google.com/file/d/1X1eviocCLNfWs84cwqAdDkDWK2Vxre-S/view?usp=sharing"
          target="blank"
          className="group relative transition-opacity duration-100 ease-in "
        >
          <FontAwesomeIcon
            icon={faFileLines}
            className="text-icon-lg text-ink-muted group-hover:text-ink"
          />
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-xs px-xs py-2xs text-label bg-surface text-ink rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            Resume
          </span>
        </a>
        <button className="group relative transition-opacity duration-100 ease-in hover:cursor-pointer">
          <FontAwesomeIcon
            icon={faAt}
            className="text-icon-lg text-ink-muted group-hover:text-ink"
            onClick={() => {
              navigator.clipboard.writeText("bernardliu217@gmail.com");
              setToast(true);
              setTimeout(() => {
                setToast(false);
              }, 2000);
            }}
          />
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-xs px-xs py-2xs text-label bg-surface text-ink rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            {toast ? <div>Copied to clipboard!</div> : <div>Email</div>}
          </span>
        </button>
      </div>
    </BentoBox>
  );
};

export default Links;
