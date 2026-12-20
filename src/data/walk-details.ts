import { loadOverviewRoutes } from "./routes";

import type { Walk } from "./walks";

export type Language = "nl" | "en";

export interface PoiStory {
  id: string;
  sourceName?: string;
  number?: number;
  label: string;
  title: string;
  text: string;
  children?: string;
  childrenTitle?: string;
  childrenActivity?: string;
  links?: { label: string; url: string }[];
  childrenLinks?: { label: string; url: string }[];
  audio?: { adults?: string; children?: string; nature?: string; adultNature?: string };
  image?: string;
  imageAlt?: string;
  soundCredit?: string;
  soundSource?: string;
  aiNarration?: boolean;
}

type WalkCopy = {
  intro: string;
  adults: string;
  children: string;
  accessibility: string;
  footwear: string;
  arrival?: string;
  parking?: string;
  transit?: string;
};

type WalkDetails = {
  distanceKm?: number | null;
  durationMinutes?: number | null;
  difficulty?: 1 | 2 | 3 | 4 | 5 | "easy" | "moderate" | "challenging" | null;
  transitPlannerUrl?: string;
  start?: [number, number];
  source: string;
  visitSource?: string;
  content: Record<Language, WalkCopy>;
};

const details = import.meta.glob<WalkDetails>("../../data/*/walk.json", {
  eager: true,
  import: "default"
});

export const walkAudio = import.meta.glob<string>("../../data/*/audio/**/*.mp3", {
  eager: true,
  import: "default",
  query: "?url&no-inline"
});

export function getWalkDetails(walk: Walk) {
  return details[`../../data/${walk.id}/walk.json`];
}

const routeFiles = import.meta.glob<string>("../../data/*/route.geojson", { eager: true, import: "default", query: "?raw" });
const poiFiles = import.meta.glob<string>("../../data/*/pois/poi.geojson", { eager: true, import: "default", query: "?raw" });

export function loadWalkPois(walk: Walk) {
  const local = poiFiles[`../../data/${walk.id}/pois/poi.geojson`];
  return local ? JSON.parse(local) : { type: "FeatureCollection", features: [] };
}

export async function loadWalkRoute(walk: Walk) {
  const local = routeFiles[`../../data/${walk.id}/route.geojson`];
  if (local) return JSON.parse(local);
  const overview = await loadOverviewRoutes();
  return {
    ...overview,
    features: overview.features.filter(
      (feature: { properties: { Nr: string } }) =>
        String(feature.properties.Nr).match(/^\d+/)?.[0] === String(walk.number)
    )
  };
}

export function lineDistanceKm(coordinates: [number, number][]) {
  const rad = Math.PI / 180;
  let distance = 0;
  for (let i = 1; i < coordinates.length; i++) {
    const [lon1, lat1] = coordinates[i - 1];
    const [lon2, lat2] = coordinates[i];
    const a = Math.sin((lat2 - lat1) * rad / 2) ** 2
      + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin((lon2 - lon1) * rad / 2) ** 2;
    distance += 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
  }
  return distance;
}
