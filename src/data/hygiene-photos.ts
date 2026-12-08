import type { HygieneTool } from "@/lib/content";
import type { ImageMetadata } from "astro";

/**
 * Real photos of the hygiene kit (/guias/kit-de-higiene). A tool with a photo shows it
 * in its card. Tools without a photo are displayed as text cards.
 *
 * Photos: the clinic's own, on a plain white background, product centered, no visible
 * brand names (Ley 35 de 1989: no product brands in clinical content). Save them in
 * `src/assets/kit/` and register them here, e.g.:
 *
 *   import interdental from "@/assets/kit/cepillo-interdental.jpg";
 *   export const HYGIENE_PHOTOS = { "interdental-brush": interdental };
 */
export const HYGIENE_PHOTOS: Partial<Record<HygieneTool["id"], ImageMetadata>> = {};
