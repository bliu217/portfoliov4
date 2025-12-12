import React from "react";
import MostUsedApps from "../MostUsedApps";
import SpotifyRecentlyPlayed from "../SpotifyRecentlyPlayed";
import ArtCarousel from "../ArtCarousel";

const MainRight = () => {
  return (
    <div className="flex-1/3 flex flex-col h-full min-h-0 w-[430px]">
      <MostUsedApps />
      <SpotifyRecentlyPlayed />
      <ArtCarousel />
    </div>
  );
};

export default MainRight;
