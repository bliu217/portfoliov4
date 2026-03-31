import React from "react";
import MostUsedApps from "../MostUsedApps";
import SpotifyRecentlyPlayed from "../SpotifyRecentlyPlayed";
import ArtCarousel from "../ArtCarousel";
import ScrollShadow from "../ScrollShadow";

const MainRight = () => {
  return (
    <div className="flex-1/3 lg:flex-1 2xl:flex-1/3 h-full min-h-0 w-full 2xl:w-[430px]  rounded-[30px] overflow-hidden">
      <ScrollShadow scrollClassName="flex flex-col overflow-y-auto gap-6 min-h-0 scrollbar-hide">
        <div className="flex flex-col lg:flex-row-reverse lg:items-stretch 2xl:flex-col gap-6">
          <div className="flex lg:flex-2/5 flex-col gap-6 lg:h-full 2xl:h-min">
            <MostUsedApps />
            <SpotifyRecentlyPlayed />
          </div>
          <div className="lg:flex-3/5 lg:h-full 2xl:h-auto">
            <ArtCarousel />
          </div>
        </div>
      </ScrollShadow>
    </div>
  );
};

export default MainRight;
