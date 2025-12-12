import React from "react";
import MostUsedApps from "../MostUsedApps";
import SpotifyRecentlyPlayed from "../SpotifyRecentlyPlayed";
import ArtCarousel from "../ArtCarousel";

const MainRight = () => {
  return (
    <div className="flex-1/3 flex flex-col h-full min-h-0 w-full 2xl:w-[430px] gap-6">
      <MostUsedApps />
      <SpotifyRecentlyPlayed />
      <ArtCarousel />
    </div>
  );
};

export default MainRight;
