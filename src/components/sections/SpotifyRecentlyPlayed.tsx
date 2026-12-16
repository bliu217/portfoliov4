import React from "react";
import BentoBox from "@/components/ui/BentoBox";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpotify } from "@fortawesome/free-brands-svg-icons";

const SpotifyRecentlyPlayed = () => {
  return (
    <BentoBox title="Recently Played" className="gap-md">
      <a
        href="https://open.spotify.com/track/4Jj48NypRej8Rld9U69Nvm?si=be3530b5da9947de"
        target="blank"
      >
        <FontAwesomeIcon
          icon={faSpotify}
          className="transition-colors hover:cursor-pointer absolute top-md right-md text-icon-md text-ink-subtle hover:text-ink ease-in-out duration-300"
        />
      </a>
      <div className="flex flex-row gap-lg items-center">
        <Image
          src="/images/song/display.webp"
          alt="album-image"
          width={72}
          height={72}
          className="rounded-[10px] object-cover"
        />

        <div>
          <div className="font-bold text-title">Disillusioned</div>
          <div>Daniel Caesar ft. serpentwithfeet</div>
        </div>
      </div>
    </BentoBox>
  );
};

export default SpotifyRecentlyPlayed;
