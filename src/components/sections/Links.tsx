"use client";
import React, { useState } from "react";
import BentoBox from "@/components/ui/BentoBox";
import Tooltip from "@/components/ui/Tooltip";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileLines, faAt } from "@fortawesome/free-solid-svg-icons";

const Links = () => {
  const [toast, setToast] = useState(false);

  return (
    <BentoBox>
      <div className="flex justify-center px-md gap-sm">
        <Tooltip text="GitHub">
          {(trigger) => (
            <a
              href="https://github.com/bliu217"
              target="blank"
              className="group"
              {...trigger}
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="text-icon-lg text-ink-muted group-hover:text-ink transition-colors"
              />
            </a>
          )}
        </Tooltip>
        <Tooltip text="LinkedIn">
          {(trigger) => (
            <a
              href="https://www.linkedin.com/in/bernardliu217/"
              target="blank"
              className="group"
              {...trigger}
            >
              <FontAwesomeIcon
                icon={faLinkedin}
                className="text-icon-lg text-ink-muted group-hover:text-ink transition-colors"
              />
            </a>
          )}
        </Tooltip>
        <Tooltip text="Resume">
          {(trigger) => (
            <a
              href="https://drive.google.com/file/d/1X1eviocCLNfWs84cwqAdDkDWK2Vxre-S/view?usp=sharing"
              target="blank"
              className="group"
              {...trigger}
            >
              <FontAwesomeIcon
                icon={faFileLines}
                className="text-icon-lg text-ink-muted group-hover:text-ink transition-colors"
              />
            </a>
          )}
        </Tooltip>
        <Tooltip text={toast ? "Copied to clipboard!" : "Email"}>
          {(trigger) => (
            <button className="group hover:cursor-pointer" {...trigger}>
              <FontAwesomeIcon
                icon={faAt}
                className="text-icon-lg text-ink-muted group-hover:text-ink transition-colors"
                onClick={() => {
                  navigator.clipboard.writeText("bernardliu217@gmail.com");
                  setToast(true);
                  setTimeout(() => {
                    setToast(false);
                  }, 2000);
                }}
              />
            </button>
          )}
        </Tooltip>
      </div>
    </BentoBox>
  );
};

export default Links;
