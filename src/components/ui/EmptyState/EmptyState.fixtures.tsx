import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "@/components/ui/BentoBox";
import EmptyState from "./EmptyState";

/** Fixture ids, shared with EmptyState.spec.ts. */
export const ids = { loading: "loading", empty: "empty", withIcon: "with-icon" } as const;

export default function EmptyStateFixtures() {
  return (
    <>
      {/* In a tile, as used by sections/ArtCarousel.tsx. */}
      <Fixture id={ids.loading} label="Loading">
        <BentoBox title="Photos" className="items-center gap-md">
          <EmptyState title="Loading photos" message="One moment." />
        </BentoBox>
      </Fixture>
      {/* The message is long enough to wrap on a phone. */}
      <Fixture id={ids.empty} label="Empty">
        <BentoBox title="Photos" className="items-center gap-md">
          <EmptyState title="No photos yet" message="The ones I like best will show up here once I pick them." />
        </BentoBox>
      </Fixture>
      {/* Straight on the page, as used by sections/ProjectView.tsx. */}
      <Fixture id={ids.withIcon} label="With an icon">
        <EmptyState icon="👷" title="Under Construction" message="Come back later." />
      </Fixture>
    </>
  );
}
