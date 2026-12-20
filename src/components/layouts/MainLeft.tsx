import React from "react";
import TitleBox from "@/components/sections/TitleBox";
import ProjectsAndExperiences from "@/components/sections/ProjectsAndExperiences";
import Misc from "@/components/sections/Misc";
import ScrollShadow from "@/components/ui/ScrollShadow";

const MainLeft = () => {
  return (
    <div className="flex-2/3 flex flex-col relative h-full gap-md">
      <TitleBox />
      <div className="flex flex-col lg:flex-row flex-1 h-full gap-md min-h-0 ">
        <div className="rounded-tile overflow-hidden flex-3/5">
          <ScrollShadow label="Experiences and projects" scrollClassName="flex flex-col overflow-y-auto gap-md min-h-0 scrollbar-hide">
            <ProjectsAndExperiences />
          </ScrollShadow>
        </div>
        {/* Floor: the nowrap title tiles in Misc need 338px, just over 2/5 at 1536px. */}
        <div className="rounded-tile overflow-hidden flex-2/5 2xl:min-w-85">
          <Misc />
        </div>
      </div>
    </div>
  );
};

export default MainLeft;
