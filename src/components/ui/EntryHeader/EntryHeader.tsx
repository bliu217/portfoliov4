import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPeopleGroup } from "@fortawesome/free-solid-svg-icons";
import { hackathonPrefix } from "@/utils/entry";

/**
 * Who an Entry was for: its logo, title and subtitle (DESIGN.md "Entry Header").
 * A card and the Modal it opens share it. The title is an `<h2>`. `hackathon`
 * marks the subtitle as the hackathon it was built at.
 */
export interface EntryHeaderProps {
  title: string;
  subtitle?: string;
  /** Puts an icon before the subtitle, which is then the event's name. */
  hackathon?: boolean;
  /** The path of its logo. */
  imageUrl: string;
}

const EntryHeader = ({ title, subtitle, hackathon, imageUrl }: EntryHeaderProps) => (
  <div className="flex min-w-0 items-center gap-sm lg:gap-md">
    {/* Decorative: the title and subtitle name it. */}
    <Image
      src={imageUrl}
      alt=""
      height={48}
      width={48}
      className="size-xl shrink-0 rounded-media object-cover"
    />
    <div className="min-w-0">
      <h2 className="text-title font-bold">{title}</h2>
      {subtitle ? (
        <p className="italic">
          {hackathon ? (
            <>
              <FontAwesomeIcon icon={faPeopleGroup} widthAuto className="mr-xs text-body" />
              <span className="sr-only">{hackathonPrefix({ subtitle, hackathon })}</span>
            </>
          ) : null}
          {subtitle}
        </p>
      ) : null}
    </div>
  </div>
);

export default EntryHeader;
