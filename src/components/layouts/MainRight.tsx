import React from "react";
import Image from "next/image";
import MostUsedApps from "@/components/sections/MostUsedApps";
import SpotifyRecentlyPlayed from "@/components/sections/SpotifyRecentlyPlayed";
import ArtCarousel from "@/components/sections/ArtCarousel";
import ScrollShadow from "@/components/ui/ScrollShadow";

const MainRight = () => {
  return (
    <div className="lg:flex-1 2xl:flex-3/10 h-full min-h-0 w-full 2xl:w-[430px]  rounded-[30px] overflow-hidden">
      <ScrollShadow scrollClassName="flex flex-col overflow-y-auto gap-6 min-h-0 scrollbar-hide">
        <div className="flex flex-col lg:flex-row-reverse lg:items-stretch 2xl:flex-col gap-6">
          <div className="flex lg:flex-2 flex-col gap-6 self-stretch">
            <MostUsedApps />
            <SpotifyRecentlyPlayed />
          </div>
          <div className="lg:flex-3 self-stretch">
            <ArtCarousel />
          </div>
        </div>
      </ScrollShadow>
    </div>
  );
};

export default MainRight;
