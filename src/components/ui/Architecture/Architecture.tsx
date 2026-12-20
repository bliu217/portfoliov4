import { Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import TechnologyList from "@/components/ui/TechnologyList";
import type { ArchitectureLayers, Layer } from "@/utils/entry";

/**
 * The Layers of a system and what each was built and tested with, stacked from
 * frontend to data (DESIGN.md "Architecture"). Arrows join those; operations
 * sit apart, below them. No variants: a Layer with no technologies isn't shown.
 */
export interface ArchitectureProps {
  layers: ArchitectureLayers;
}

/** The Layers that call each other, in order. */
const JOINED = [
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["data", "Data"],
] as const;

const hasTechnologies = (layer?: Layer): layer is Layer =>
  layer !== undefined && layer.builtWith.length + (layer.testedWith?.length ?? 0) > 0;

/** Whether there is any Layer to show. */
export const hasLayers = (layers: ArchitectureLayers) =>
  Object.values(layers).some(hasTechnologies);

const LayerPanel = ({ name, layer }: { name: string; layer: Layer }) => (
  <section className="flex flex-col gap-sm rounded-media bg-surface-raised p-sm lg:flex-row lg:items-center lg:gap-md">
    <h4 className="text-subtitle lg:w-36 lg:shrink-0">{name}</h4>
    <div className="lg:flex-1">
      <TechnologyList technologies={layer.builtWith} layout="columns" />
    </div>
    {layer.testedWith?.length ? (
      <div className="flex flex-col gap-xs lg:shrink-0">
        <p className="text-label text-ink-muted">Tested with</p>
        <TechnologyList technologies={layer.testedWith} layout="columns" />
      </div>
    ) : null}
  </section>
);

const Architecture = ({ layers }: ArchitectureProps) => {
  const joined = JOINED.flatMap(([key, name]) => {
    const layer = layers[key];
    return hasTechnologies(layer) ? [{ name, layer }] : [];
  });
  return (
    <div className="flex flex-col gap-md">
      {joined.length > 0 && (
        <div className="flex flex-col gap-xs">
          {joined.map(({ name, layer }, index) => (
            <Fragment key={name}>
              {index > 0 && (
                <div className="flex justify-center text-ink-muted lg:justify-start lg:pl-xl">
                  <FontAwesomeIcon icon={faArrowDown} className="text-body" />
                </div>
              )}
              <LayerPanel name={name} layer={layer} />
            </Fragment>
          ))}
        </div>
      )}
      {hasTechnologies(layers.operations) && (
        <LayerPanel name="CI/CD & operations" layer={layers.operations} />
      )}
    </div>
  );
};

export default Architecture;
