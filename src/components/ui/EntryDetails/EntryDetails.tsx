import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Architecture, { hasLayers } from "@/components/ui/Architecture";
import Disclosure from "@/components/ui/Disclosure";
import EntryHeader from "@/components/ui/EntryHeader";
import ScrollShadow from "@/components/ui/ScrollShadow";
import TechnologyList from "@/components/ui/TechnologyList";
import { formatPeriod, type Entry } from "@/utils/entry";

/**
 * Everything about one Entry, as the content of a `panel` Modal (DESIGN.md
 * "Entry Details"): its header and dates, which stay, over its description,
 * Contributions, Architecture, Day-to-day tools and Learning Diary, which
 * scroll. Its Contributions and lessons are Disclosures, closed each time the
 * Modal opens. No variants: a part the Entry doesn't have isn't shown.
 */
export interface EntryDetailsProps {
  entry: Entry;
}

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-sm">
    <h3 className="text-title font-bold">{title}</h3>
    {children}
  </section>
);

/** Closed boxes, one under another: each opens to show its body. A blank line
 *  in a body starts a new paragraph. */
const Disclosures = ({
  items,
}: {
  items: readonly { key: string; title: string; body: string }[];
}) => (
  <ul className="flex flex-col gap-sm">
    {items.map(({ key, title, body }) => (
      <li key={key}>
        <Disclosure title={title}>
          <div className="flex flex-col gap-sm">
            {body.split(/\n\s*\n/).map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
          </div>
        </Disclosure>
      </li>
    ))}
  </ul>
);

const EntryDetails = ({ entry }: EntryDetailsProps) => {
  const { title, subtitle, hackathon, imageUrl, period, description, links } = entry;
  const { contributions, architecture, dayToDayTools, learningDiary } = entry;
  return (
    <>
      {/* The right padding clears the Modal's Close button. */}
      <header className="flex shrink-0 flex-col gap-2xs p-md pr-2xl sm:flex-row sm:items-center sm:justify-between sm:gap-md">
        <EntryHeader title={title} subtitle={subtitle} hackathon={hackathon} imageUrl={imageUrl} />
        {/* Below `sm` it lines up with the title, past the logo. */}
        <p className="pl-2xl text-label font-bold whitespace-nowrap text-ink-muted sm:pl-0">
          {formatPeriod(period).join(" – ")}
        </p>
      </header>
      <ScrollShadow variant="modal" label={`About ${title}`}>
        <div className="flex flex-col gap-lg px-md pb-lg">
          <div className="flex flex-col items-start gap-sm">
            <p className="max-w-prose">{description}</p>
            {links?.length ? (
              <ul className="flex flex-wrap gap-x-md gap-y-xs">
                {links.map(({ label, url }) => (
                  <li key={label}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-xs text-ink-muted underline transition-colors hover:text-ink focus-ring"
                    >
                      {label}
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-label" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {contributions?.length ? (
            <Section title="Contributions">
              <Disclosures
                items={contributions.map(({ id, title, summary }) => ({
                  key: id,
                  title,
                  body: summary,
                }))}
              />
            </Section>
          ) : null}
          {architecture && hasLayers(architecture) ? (
            <Section title="Tech Stack">
              <Architecture layers={architecture} />
            </Section>
          ) : null}
          {dayToDayTools?.length ? (
            <section className="flex flex-col gap-xs text-ink-muted">
              <h3 className="text-label">Day-to-day tools</h3>
              <TechnologyList technologies={dayToDayTools} />
            </section>
          ) : null}
          {learningDiary?.lessons.length ? (
            <Section title="Learning Diary">
              {learningDiary.intro ? <p className="max-w-prose">{learningDiary.intro}</p> : null}
              <Disclosures
                items={learningDiary.lessons.map(({ title, body }) => ({
                  key: title,
                  title,
                  body,
                }))}
              />
            </Section>
          ) : null}
        </div>
      </ScrollShadow>
    </>
  );
};

export default EntryDetails;
