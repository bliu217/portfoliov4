import { Fixture } from "@/fixtures/Fixture";
import Tabs from "./Tabs";

/** Fixture ids, shared with Tabs.spec.ts. */
export const ids = { small: "small", large: "large" } as const;

const tabs = [
  { id: "one", label: "Overview", content: <p>What the project is.</p> },
  { id: "two", label: "Process", content: <p>How it was made.</p> },
  {
    id: "three",
    label: "Result",
    content: (
      <p>
        What shipped. <button type="button">Read more</button>
      </p>
    ),
  },
];

/** Hover and focus are states of these two; the spec puts them there. */
export default function TabsFixtures() {
  return (
    <>
      <Fixture id={ids.small} label="Small">
        <Tabs size="sm" label="Small example" tabs={tabs} />
      </Fixture>
      {/* Two tabs, as many as fit at Headline size on a phone. */}
      <Fixture id={ids.large} label="Large">
        <Tabs size="lg" label="Large example" tabs={tabs.slice(0, 2)} />
      </Fixture>
    </>
  );
}
