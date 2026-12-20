import Image from "next/image";

/**
 * Who an Entry was for: its logo, title and subtitle (DESIGN.md "Entry Header").
 * One look, no variants, so a card and the Modal it opens share it. The title is
 * an `<h2>`.
 */
export interface EntryHeaderProps {
  title: string;
  subtitle?: string;
  /** The path of its logo. */
  imageUrl: string;
}

const EntryHeader = ({ title, subtitle, imageUrl }: EntryHeaderProps) => (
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
      {subtitle ? <p className="italic">{subtitle}</p> : null}
    </div>
  </div>
);

export default EntryHeader;
