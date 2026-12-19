import { faGithub, faSpotify } from "@fortawesome/free-brands-svg-icons";
import { faFileLines } from "@fortawesome/free-solid-svg-icons";
import { Fixture } from "@/fixtures/Fixture";
import IconLink from "./IconLink";

/** Fixture ids, shared with IconLink.spec.ts. */
export const ids = { large: "large", medium: "medium", sameTab: "same-tab" } as const;

/** Where the external fixtures point. The spec answers for it, so nothing leaves the machine. */
export const EXTERNAL_URL = "https://example.com/profile";

/** Hover and focus are states of these; the spec puts them there. */
export default function IconLinkFixtures() {
  return (
    <>
      {/* Centered with room above, where the tooltip shows. */}
      <Fixture id={ids.large} label="Large, external">
        <div className="flex justify-center p-xl">
          <IconLink href={EXTERNAL_URL} icon={faGithub} label="GitHub" external />
        </div>
      </Fixture>
      <Fixture id={ids.medium} label="Medium, external">
        <div className="flex justify-center p-xl">
          <IconLink href={EXTERNAL_URL} icon={faSpotify} label="Spotify" size="md" external />
        </div>
      </Fixture>
      <Fixture id={ids.sameTab} label="Same tab">
        <div className="flex justify-center p-xl">
          <IconLink href="#resume" icon={faFileLines} label="Resume" />
        </div>
      </Fixture>
    </>
  );
}
