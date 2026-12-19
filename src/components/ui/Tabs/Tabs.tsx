"use client";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/** One tab and the panel it opens. */
export interface Tab {
  /** Unique within its Tabs. */
  id: string;
  label: string;
  content: ReactNode;
}

/**
 * A row of tabs above the panel of the active one (DESIGN.md "Tabs"). Opens on
 * the first tab. A panel is mounted only while its tab is active, so it always
 * opens fresh: scrolled to the top, with its own state reset.
 * - `size="sm"`: Label tabs, for switching views inside a tile.
 * - `size="lg"`: centered Headline tabs, for switching a whole page section.
 */
export interface TabsProps {
  size: "sm" | "lg";
  /** The tab list's accessible name. */
  label: string;
  tabs: readonly Tab[];
}

const LIST_SIZES = {
  sm: "gap-sm text-label",
  lg: "justify-center gap-xl text-headline",
} as const;

const TAB_SIZES = {
  // A Label line is 20px tall: the padding makes a 28px touch target, and the
  // margin keeps it from taking up any more room.
  sm: "-my-2xs py-2xs",
  lg: "",
} as const;

/** The index `key` moves to from `index`, wrapping around, or null for other keys. */
function targetIndex(key: string, index: number, count: number) {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

const Tabs = ({ size, label, tabs }: TabsProps) => {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = tabs[activeIndex];
  const tabId = (tab: Tab) => `${baseId}-${tab.id}-tab`;
  const panelId = `${baseId}-${active.id}-panel`;

  const onKeyDown = (event: KeyboardEvent) => {
    // With a modifier it's a browser shortcut (Alt+Left goes back).
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = targetIndex(event.key, activeIndex, tabs.length);
    if (target === null) return;
    event.preventDefault();
    setActiveIndex(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div className="flex flex-col gap-md">
      <div
        role="tablist"
        aria-label={label}
        className={`flex items-center font-medium ${LIST_SIZES[size]}`}
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={tabId(tab)}
              aria-selected={selected}
              // Only the active tab's panel exists to point at.
              aria-controls={selected ? panelId : undefined}
              // One Tab stop for the list; the arrow keys move inside it.
              tabIndex={selected ? 0 : -1}
              className={`cursor-pointer text-ink-muted transition-colors hover:text-ink aria-selected:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${TAB_SIZES[size]}`}
              onClick={() => setActiveIndex(index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div key={active.id} role="tabpanel" id={panelId} aria-labelledby={tabId(active)}>
        {active.content}
      </div>
    </div>
  );
};

export default Tabs;
