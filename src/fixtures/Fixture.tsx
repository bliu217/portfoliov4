import type { ReactNode } from "react";

/**
 * One variant or state on a `/__fixtures/<name>` page. Specs find it with the
 * `fixture(page, id)` helper and screenshot it on its own.
 */
export function Fixture({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={label} data-fixture={id}>
      {children}
    </section>
  );
}
