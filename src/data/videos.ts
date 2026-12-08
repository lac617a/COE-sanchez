import alineaproPoster from "@/assets/videos/alineapro.jpg";
import alignerUsagePoster from "@/assets/videos/alineadores-colocacion.jpg";
import blanqueamientoPoster from "@/assets/videos/blanqueamiento.jpg";
import brushingPoster from "@/assets/videos/cepillado-clinica.jpg";
import waxPoster from "@/assets/videos/cera.jpg";
import consultorioPoster from "@/assets/videos/consultorio.jpg";
import flossPoster from "@/assets/videos/hilo-dental.jpg";
import limpiezaPoster from "@/assets/videos/limpieza-blanqueamiento.jpg";
import sarroPoster from "@/assets/videos/sarro.jpg";

import type { ImageMetadata } from "astro";

/**
 * Short how-to videos recorded by the clinic (15–40 s, vertical, no copyrighted music).
 *
 * To publish one:
 * 1. Put the compressed MP4 in `public/videos/` (H.264, ~720 × 1280, under ~8 MB).
 * 2. Optional but recommended: a cover image in `src/assets/videos/` and captions (.vtt)
 *    in `public/videos/`.
 * 3. Fill `file` (and `poster` / `captions`) below.
 * 4. Clinical review: leave `review: "pendiente"` until Dra. Lorena Sánchez Lázaro approves
 *    the video; with REQUIRE_CLINICAL_REVIEW=true the build fails on a pending video.
 *
 * A video without `file` is not shown on the site (in development a placeholder marks its spot).
 * Never use videos from other clinics or from licensed libraries without a license.
 *
 * Two kinds:
 * - "guia": patient how-to videos for /guias. They need clinical review (badge + build gate).
 * - "clinica": the clinic's own Instagram videos (clinic tour, procedures, explanations), used on
 *   landing and specialty pages. Downloaded from @od.sanchezquintero / @alineaprodental with the
 *   user's permission on 2026-12-05; patients and staff shown need written consent.
 */
export type Video = {
  id: string;
  /** Short title shown under the video (patient-facing, Spanish). */
  title: string;
  /** One sentence on what the patient will learn (patient-facing, Spanish). */
  description: string;
  /** File name inside `public/videos/`, e.g. "cepillado.mp4". */
  file?: string;
  /** Cover image shown before playing. Without it, the first frame is used. */
  poster?: ImageMetadata;
  /** WebVTT captions file inside `public/videos/`, e.g. "cepillado.vtt". */
  captions?: string;
  /** Phone videos are usually vertical (9:16). */
  orientation?: "vertical" | "horizontal";
  /** Clinical review, same rule as the guides. */
  review: "pendiente" | "revisado";
  /** "guia" (default): patient how-to. "clinica": clinic video for landing pages. */
  kind?: "guia" | "clinica";
};

export const VIDEOS = [
  {
    id: "cepillado",
    title: "Cómo cepillarse con brackets",
    description: "Demostración visual, sin audio, del cepillado con brackets.",
    file: "cepillado-clinica-sin-audio.mp4",
    poster: brushingPoster,
    review: "pendiente",
  },
  {
    id: "interdental-hilo",
    title: "Cepillo interdental e hilo con enhebrador",
    description:
      "Demostración visual, sin audio, del cepillo interdental y el hilo dental con brackets.",
    file: "hilo-dental-sin-audio.mp4",
    poster: flossPoster,
    review: "pendiente",
  },
  {
    id: "cera",
    title: "Cómo poner la cera de ortodoncia",
    description: "Demostración visual, sin audio, del uso de la cera de ortodoncia.",
    file: "cera-sin-audio.mp4",
    poster: waxPoster,
    review: "pendiente",
  },
  {
    id: "alineadores",
    title: "Cómo poner y quitar sus alineadores AlineaPro",
    description: "Animación visual, sin audio, sobre el uso de alineadores.",
    file: "alineadores-colocacion-sin-audio.mp4",
    poster: alignerUsagePoster,
    review: "pendiente",
  },
  {
    id: "consultorio",
    title: "Conozca nuestro consultorio",
    description: "Un recorrido por la clínica, en la Calle 33 # 28-18 de Bucaramanga.",
    file: "consultorio.mp4",
    poster: consultorioPoster,
    review: "pendiente",
    kind: "clinica",
  },
  {
    id: "limpieza-blanqueamiento",
    title: "Limpieza y blanqueamiento, paso a paso",
    description: "Así se hace en la clínica una limpieza dental antes del blanqueamiento.",
    file: "limpieza-blanqueamiento.mp4",
    poster: limpiezaPoster,
    review: "pendiente",
    kind: "clinica",
  },
  {
    id: "blanqueamiento",
    title: "Blanqueamiento dental, explicado por el Dr. José David Quintero",
    description: "Los pasos de una sesión de blanqueamiento en el consultorio.",
    file: "blanqueamiento.mp4",
    poster: blanqueamientoPoster,
    review: "pendiente",
    kind: "clinica",
  },
  {
    id: "alineapro-explicacion",
    title: "Qué son los alineadores AlineaPro",
    description: "El Dr. José David Quintero muestra los alineadores y cómo funcionan.",
    file: "alineapro.mp4",
    poster: alineaproPoster,
    review: "pendiente",
    kind: "clinica",
  },
  {
    id: "sarro",
    title: "¿Por qué se forma el sarro?",
    description: "Por qué el cepillado no basta para retirarlo y cada cuánto hacerse una limpieza.",
    file: "sarro.mp4",
    poster: sarroPoster,
    review: "pendiente",
    kind: "clinica",
  },
] as const satisfies readonly Video[];

export type VideoId = (typeof VIDEOS)[number]["id"];

export function getVideo(id: VideoId): Video {
  const video = VIDEOS.find((item) => item.id === id);
  if (!video) throw new Error(`Unknown video "${id}" (src/data/videos.ts).`);
  return video;
}

// With REQUIRE_CLINICAL_REVIEW=true, a published video must be clinically reviewed.
if (import.meta.env.REQUIRE_CLINICAL_REVIEW === "true") {
  const pending = (VIDEOS as readonly Video[]).filter(
    (video) => video.file && (video.kind ?? "guia") === "guia" && video.review !== "revisado",
  );
  if (pending.length > 0) {
    throw new Error(
      `Videos without clinical review: ${pending.map((video) => video.id).join(", ")}.`,
    );
  }
}
