"use client";
import React, { useState } from "react";
import BentoBox from "@/components/ui/BentoBox";
import IconLink from "@/components/ui/IconLink";
import Tooltip from "@/components/ui/Tooltip";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileLines, faAt } from "@fortawesome/free-solid-svg-icons";

const Links = () => {
  const [toast, setToast] = useState(false);

  return (
    <BentoBox>
      <div className="flex justify-center px-md gap-sm">
        <IconLink href="https://github.com/bliu217" icon={faGithub} label="GitHub" external />
        <IconLink
          href="https://www.linkedin.com/in/bernardliu217/"
          icon={faLinkedin}
          label="LinkedIn"
          external
        />
        <IconLink
          href="https://drive.google.com/file/d/1X1eviocCLNfWs84cwqAdDkDWK2Vxre-S/view?usp=sharing"
          icon={faFileLines}
          label="Resume"
          external
        />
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
