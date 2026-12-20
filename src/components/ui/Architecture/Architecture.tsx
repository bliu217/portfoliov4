import TechnologyList from "@/components/ui/TechnologyList";
import type { ArchitectureLayers, Layer } from "@/utils/entry";

/**
 * The Layers of a system, from frontend to operations (DESIGN.md
 * "Architecture"). Each is a panel with what it was built with, joined by a
 * neck to a second one with what tested it. No variants: a Layer with no
 * technologies isn't shown.
 */
export interface ArchitectureProps {
  layers: ArchitectureLayers;
}

const LAYERS = [
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["data", "Data"],
  ["operations", "CI/CD & operations"],
] as const;

const hasTechnologies = (layer?: Layer): layer is Layer =>
  layer !== undefined && layer.builtWith.length + (layer.testedWith?.length ?? 0) > 0;

/** Whether there is any Layer to show. */
export const hasLayers = (layers: ArchitectureLayers) =>
  Object.values(layers).some(hasTechnologies);

/**
 * Joins two panels: downwards, and across from `lg`. It overlaps each by a
 * pixel, so no seam shows where a panel ends between two pixels.
 */
const Neck = () => (
  <>
    <svg
      aria-hidden
      viewBox="0 0 48 32"
      className="-my-px ml-lg h-lg w-xl shrink-0 fill-surface-raised lg:hidden"
    >
      <path d="M0 0C21 0 21 8 21 16S21 32 0 32H48C27 32 27 24 27 16S27 0 48 0Z" />
    </svg>
    {/* As tall as the panels, even if one wraps. */}
    <svg
      aria-hidden
      viewBox="0 0 80 56"
      preserveAspectRatio="none"
      className="-mx-px hidden h-auto w-20 shrink-0 fill-surface-raised lg:block"
    >
      <path d="M0 0C25 0 29 25 40 25S55 0 80 0V56C55 56 51 31 40 31S25 56 0 56Z" />
    </svg>
  </>
);

const PANEL = "rounded-tile bg-surface-raised px-md py-sm";

const LayerRow = ({ name, layer: { builtWith, testedWith = [] } }: { name: string; layer: Layer }) => {
  const joined = builtWith.length > 0 && testedWith.length > 0;
  return (
    <section className="flex flex-col gap-xs">
      <h4 className="pl-md text-body">{name}</h4>
      <div className="flex flex-col items-start lg:flex-row lg:items-stretch">
        {builtWith.length > 0 && (
          <div className={`${PANEL} ${joined ? "lg:rounded-r-none lg:pr-2xs" : ""}`}>
            <TechnologyList technologies={builtWith} layout="columns" />
          </div>
        )}
        {joined && <Neck />}
        {testedWith.length > 0 && (
          <div
            className={`relative flex flex-col gap-xs ${PANEL} ${joined ? "lg:rounded-l-none lg:pl-2xs" : ""}`}
          >
            {/* Beside the Layer's name from `lg`, unless this panel is right under it. */}
            <p
              className={`text-label text-ink-muted ${joined ? "lg:absolute lg:bottom-full lg:left-2xs lg:pb-xs" : ""}`}
            >
              Tested with
            </p>
            <TechnologyList technologies={testedWith} layout="columns" />
          </div>
        )}
      </div>
    </section>
  );
};

const Architecture = ({ layers }: ArchitectureProps) => (
  <div className="@container flex flex-col gap-md">
    {LAYERS.map(([key, name]) => {
      const layer = layers[key];
      return hasTechnologies(layer) && <LayerRow key={key} name={name} layer={layer} />;
    })}
  </div>
);

export default Architecture;
