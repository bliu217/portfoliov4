import type { ReactNode } from "react";
import { Fixture } from "@/fixtures/Fixture";
import Disclosure from "./Disclosure";

/** Fixture ids, shared with Disclosure.spec.ts. */
export const ids = { short: "short", long: "long", list: "list" } as const;

/** Made up, so real content can change freely. */
export const content = {
  short: { title: "Search", body: "Made the whole catalogue searchable." },
  long: {
    title: "Stopping customers from being charged twice when a payment times out",
    body: "An interrupted checkout now picks up where it left off, so a customer who refreshes, loses their connection or taps Pay twice is charged once. The order, its payment and its receipt stay in step however the checkout ends, and support can see each attempt.",
  },
  list: ["Search", "Checkout recovery", "Faster image loading"],
} as const;

/** The Modal's panel, which a Disclosure always sits on. */
const Panel = ({ children }: { children: ReactNode }) => (
  <div className="max-w-modal rounded-tile bg-surface-overlay p-md font-medium">{children}</div>
);

export default function DisclosureFixtures() {
  return (
    <>
      <Fixture id={ids.short} label="A short title">
        <Panel>
          <Disclosure title={content.short.title}>
            <p>{content.short.body}</p>
          </Disclosure>
        </Panel>
      </Fixture>
      {/* The title wraps on a phone, and the body wraps everywhere: both stop at 65ch. */}
      <Fixture id={ids.long} label="A long title and body">
        <Panel>
          <Disclosure title={content.long.title}>
            <p>{content.long.body}</p>
          </Disclosure>
        </Panel>
      </Fixture>
      {/* Stacked, as Entry Details lists them. */}
      <Fixture id={ids.list} label="A list">
        <Panel>
          <ul className="flex flex-col gap-sm">
            {content.list.map((title) => (
              <li key={title}>
                <Disclosure title={title}>
                  <p>What the team needed, what I tried, and what we shipped.</p>
                </Disclosure>
              </li>
            ))}
          </ul>
        </Panel>
      </Fixture>
    </>
  );
}
