import { useEffect, useState, type RefObject } from "react";

/** Rules out sub-pixel rounding at the edges. */
const THRESHOLD_PX = 2;

/** Every Tab stop, whether or not it is displayed. */
export const FOCUSABLE =
  ":is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, summary, [tabindex]):not([tabindex^='-'])";

/** The attributes that can add a Tab stop or take one away. `class` is how Tailwind hides a control. */
const STOP_ATTRIBUTES = ["class", "disabled", "hidden", "href", "tabindex"];

/**
 * What a scroll container has to show and allow. Kept up to date as it scrolls
 * or resizes, as its children resize (an image loads, a font or style changes),
 * and as its DOM changes: nodes, text and the attributes above. Inline `style`
 * is left out, because the marquee writes it on every frame.
 */
export function useScrollRegion(ref: RefObject<HTMLElement | null>) {
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [hasStop, setHasStop] = useState(true);

  useEffect(() => {
    const region = ref.current;
    if (!region) return;

    const check = () => {
      const { scrollTop, clientHeight, scrollHeight } = region;
      setCanScrollUp(scrollTop > THRESHOLD_PX);
      setCanScrollDown(scrollHeight - clientHeight - scrollTop > THRESHOLD_PX);
      // Controls that aren't displayed, like the arrows on mobile, don't count.
      setHasStop(
        Array.from(region.querySelectorAll(FOCUSABLE)).some((control) => control.getClientRects().length > 0),
      );
    };

    check();

    region.addEventListener("scroll", check);
    window.addEventListener("resize", check);
    const resizeObserver = new ResizeObserver(check);
    // The region's own box doesn't grow with its content, so its children are observed too.
    const observeSizes = () => {
      resizeObserver.disconnect();
      for (const box of [region, ...region.children]) {
        resizeObserver.observe(box, { box: "border-box" });
      }
    };
    observeSizes();
    const mutationObserver = new MutationObserver((mutations) => {
      if (mutations.some(({ type, target }) => type === "childList" && target === region)) {
        observeSizes();
      }
      check();
    });
    // This also reports the tabindex set on the region itself. That can't loop:
    // `check` only looks for stops inside the region, so its answer stays the same.
    mutationObserver.observe(region, {
      childList: true,
      subtree: true,
      characterData: true,
      attributeFilter: STOP_ATTRIBUTES,
    });

    return () => {
      region.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [ref]);

  return {
    canScrollUp,
    canScrollDown,
    /**
     * For the container: makes it a keyboard stop while it overflows and holds
     * nothing to Tab to. Not every browser does that for scroll containers.
     */
    tabIndex: (canScrollUp || canScrollDown) && !hasStop ? 0 : undefined,
  };
}
