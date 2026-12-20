/**
 * What a section shows instead of its content while that is loading, missing or
 * not built yet (DESIGN.md "Empty State"). One look, no variants: the section
 * places it, in a tile or straight on the page.
 */
export interface EmptyStateProps {
  /** A decorative emoji above the title, for content that isn't built yet. */
  icon?: string;
  /** What is going on, in a few words. */
  title: string;
  /** What the visitor can expect, or do in the meantime. */
  message: string;
}

const EmptyState = ({ icon, title, message }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-sm text-center font-medium text-body text-ink-muted">
    {icon ? (
      // Emoji glyphs are full-color and ignore `color`, so text-ink-subtle can't
      // dim them. opacity-50 applies the same Ink Subtle tier (50%).
      <span aria-hidden="true" className="text-icon-lg opacity-50">
        {icon}
      </span>
    ) : null}
    <p className="font-bold text-subtitle">{title}</p>
    <p>{message}</p>
  </div>
);

export default EmptyState;
