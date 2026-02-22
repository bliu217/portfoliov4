import React from "react";
import MostUsedApps from "../MostUsedApps";
import SpotifyRecentlyPlayed from "../SpotifyRecentlyPlayed";
import ArtCarousel from "../ArtCarousel";
import ScrollShadow from "../ScrollShadow";

const MainRight = () => {
  return (
    <div className="flex-1/3 flex flex-col h-full min-h-0 w-full 2xl:w-[430px] gap-6 rounded-[30px] overflow-hidden">
      <ScrollShadow scrollClassName="flex flex-col overflow-y-auto gap-6 min-h-0 scrollbar-hide">
        <MostUsedApps />
        <SpotifyRecentlyPlayed />
        <ArtCarousel />
      </ScrollShadow>
    </div>
  );
};

export default MainRight;
