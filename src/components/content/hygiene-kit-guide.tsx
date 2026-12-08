import { ArrowRight, ChevronDown, Clock, RefreshCw } from "lucide-react";

import { fillParams, hygieneTools } from "@/lib/content";
import { cn } from "@/lib/cn";

import type { HygieneTool } from "@/lib/content";

/**
 * Herramientas del kit de higiene (PRD §5.4), en tarjetas fijas.
 * "Cómo se usa" va plegado (<details> nativo) para que la página no abrume;
 * el texto sigue en el HTML del servidor. Los {parametros} se llenan con clinical-params.json.
 */
/** An optimized kit photo, resolved by HygieneKit.astro. */
export type KitPhoto = { src: string; width: number; height: number };

type Props = {
  group: HygieneTool["group"];
  /** Real photos by tool; tools without one are shown as text cards. */
  photos?: Partial<Record<HygieneTool["id"], KitPhoto>>;
};

export function HygieneKitGuide({ group, photos = {} }: Props) {
  const tools = hygieneTools.filter((tool) => tool.group === group);

  return (
    <ul className="my-6 grid list-none gap-4 pl-0 sm:grid-cols-2">
      {tools.map((tool) => (
        <li key={tool.id}>
          <ToolCard tool={tool} photo={photos[tool.id]} />
        </li>
      ))}
    </ul>
  );
}

function ToolCard({ tool, photo }: { tool: HygieneTool; photo?: KitPhoto }) {
  return (
    <article className="card-soft flex h-full flex-col p-5">
      {photo ? (
        <div className="flex items-center justify-center overflow-hidden rounded-[1.125rem] bg-white">
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={tool.name}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-contain"
          />
        </div>
      ) : null}

      <h3 className={cn(photo && "mt-4", "mb-0 text-xl")}>{tool.name}</h3>
      <p className="mt-1 text-ink-muted">{fillParams(tool.purpose)}</p>

      {(tool.when || tool.replace) && (
        <dl className="mt-3 space-y-1 text-base">
          {tool.when && (
            <div>
              <dt className="inline font-bold">
                <Clock aria-hidden="true" className="mr-1.5 inline size-4 align-[-2px]" />
                Cuándo:
              </dt>{" "}
              <dd className="inline">{fillParams(tool.when)}</dd>
            </div>
          )}
          {tool.replace && (
            <div>
              <dt className="inline font-bold">
                <RefreshCw aria-hidden="true" className="mr-1.5 inline size-4 align-[-2px]" />
                Cámbielo:
              </dt>{" "}
              <dd className="inline">{fillParams(tool.replace)}</dd>
            </div>
          )}
        </dl>
      )}

      {tool.steps.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex min-h-tap items-center gap-1 font-bold text-ink underline decoration-1 underline-offset-4">
            Cómo se usa
            <ChevronDown
              aria-hidden="true"
              className="size-5 transition-transform group-open:rotate-180"
            />
          </summary>
          <ol className="mt-1 list-decimal space-y-1 pl-6 marker:font-bold">
            {tool.steps.map((step) => (
              <li key={step}>{fillParams(step)}</li>
            ))}
          </ol>
        </details>
      )}

      {tool.note && <p className="mt-3 text-base text-ink-muted">{fillParams(tool.note)}</p>}

      {tool.guide && (
        <a
          href={tool.guide}
          className="mt-auto inline-flex min-h-tap items-center gap-1 pt-2 font-bold"
        >
          Vea cómo se usa en la guía
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      )}
    </article>
  );
}
