import React from "react";
import BentoBox from "@/components/ui/BentoBox";
import IconLink from "@/components/ui/IconLink";
import Image from "next/image";
import { faSpotify } from "@fortawesome/free-brands-svg-icons";

const SpotifyRecentlyPlayed = () => {
  return (
    <BentoBox title="Recently Played" className="gap-md">
      <div className="absolute top-md right-md flex">
        <IconLink
          href="https://open.spotify.com/track/4Jj48NypRej8Rld9U69Nvm?si=be3530b5da9947de"
          icon={faSpotify}
          label="Spotify"
          size="md"
          external
        />
      </div>
      <div className="flex flex-row gap-lg items-center">
        <Image
          src="/images/song/display.webp"
          alt="Cover art for “Disillusioned”: a blurred figure in white under a deep blue sky"
          width={72}
          height={72}
          className="rounded-media object-cover"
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
