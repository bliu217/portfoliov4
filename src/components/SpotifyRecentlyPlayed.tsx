import React from "react";
import BentoBox from "./BentoBox";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpotify } from "@fortawesome/free-brands-svg-icons";

const SpotifyRecentlyPlayed = () => {
  return (
    <BentoBox title="Recently Played" className="gap-6">
      <a
        href="https://open.spotify.com/track/1NaSrCqTnZdlusQ82SJhGN?si=eb10d832c0e4424a"
        target="blank"
      >
        <FontAwesomeIcon
          icon={faSpotify}
          className="transition-opacity hover:cursor-pointer absolute top-6 right-6 text-2xl opacity-50 hover:opacity-100 ease-in-out duration-300"
        />
      </a>
      <div className="flex flex-row gap-8 items-center">
        <Image
          src="/song/display.png"
          alt="album-image"
          width={72}
          height={72}
        />

        <div>
          <div className="font-bold text-2xl">TWENTIES</div>
          <div>GIVEON</div>
        </div>
      </div>
    </BentoBox>
  );
};

export default SpotifyRecentlyPlayed;
