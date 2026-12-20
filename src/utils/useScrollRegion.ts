import { useEffect, useState, type RefObject } from "react";

/** Rules out sub-pixel rounding at the edges. */
const THRESHOLD_PX = 2;

const FOCUSABLE =
  "a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, summary, [tabindex]:not([tabindex^='-'])";

/** What a scroll container has to show and allow, kept up to date as it scrolls, resizes or changes. */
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
    resizeObserver.observe(region);
    const mutationObserver = new MutationObserver(check);
    mutationObserver.observe(region, { childList: true, subtree: true, characterData: true });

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
