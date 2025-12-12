import React from "react";
import BentoBox from "./BentoBox";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileLines, faAt } from "@fortawesome/free-solid-svg-icons";

const Links = () => {
  return (
    <BentoBox>
      <div className="flex justify-between px-6 gap-4">
        <a
          href="https://github.com/bliu217"
          target="blank"
          className="transition-opacity duration-100 ease-in hover:opacity-55"
        >
          <FontAwesomeIcon icon={faGithub} className="text-5xl" />
        </a>
        <a
          href="https://www.linkedin.com/in/bernardliu217/"
          target="blank"
          className="transition-opacity duration-100 ease-in hover:opacity-55"
        >
          <FontAwesomeIcon icon={faLinkedin} className="text-5xl" />
        </a>
        <a
          href="https://drive.google.com/file/d/1v2epzZnL16LICV28Cj5kvIiCsiVlNkV5/view?usp=sharing"
          target="blank"
          className="transition-opacity duration-100 ease-in hover:opacity-55"
        >
          <FontAwesomeIcon icon={faFileLines} className="text-5xl" />
        </a>
        <a
          href="https://drive.google.com/file/d/1v2epzZnL16LICV28Cj5kvIiCsiVlNkV5/view?usp=sharing"
          target="blank"
          className="transition-opacity duration-100 ease-in hover:opacity-55"
        >
          <FontAwesomeIcon icon={faAt} className="text-5xl" />
        </a>
      </div>
    </BentoBox>
  );
};

export default Links;
