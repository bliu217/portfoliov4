import React from "react";
import TitleBox from "../TitleBox";
import Bio from "../Bio";
import ProjectsAndExperiences from "../ProjectsAndExperiences";
import Misc from "../Misc";

const MainLeft = () => {
  return (
    <div className="flex-2/3 flex flex-col relative h-full min-h-0">
      <TitleBox />
      <div className="flex flex-col lg:flex-row flex-1 min-h-0">
        <div className="flex flex-col h-full min-h-0 overflow-y-auto">
          <Bio />
          <ProjectsAndExperiences />
        </div>

        <Misc />
      </div>
    </div>
  );
};

export default MainLeft;
