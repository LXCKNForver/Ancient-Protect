import { heritageVillages } from "../data/heritageVillages";
import type { HeritageVillage } from "../types/heritageMap";

const villages = heritageVillages;
const villageById = new Map(villages.map((village) => [village.id, village]));
const searchableVillages = villages.map((village) => ({
  village,
  searchText: [village.name, village.city, village.county, village.typeLabel].join(" ").toLowerCase(),
}));

let villagesPromise: Promise<HeritageVillage[]> | null = null;

export async function getHeritageVillages(): Promise<HeritageVillage[]> {
  // TODO: 后续接入 GET /api/heritage-villages，保持返回结构与 HeritageVillage 一致。
  if (!villagesPromise) {
    villagesPromise = Promise.resolve(villages);
  }

  return villagesPromise;
}

export async function searchHeritageVillages(keyword: string): Promise<HeritageVillage[]> {
  // TODO: 后续接入 GET /api/heritage-villages?keyword=xxx。
  const normalizedKeyword = keyword.trim().toLowerCase();

  if (!normalizedKeyword) {
    return getHeritageVillages();
  }

  return Promise.resolve(
    searchableVillages
      .filter((item) => item.searchText.includes(normalizedKeyword))
      .map((item) => item.village),
  );
}

export async function getHeritageVillageById(
  id: string,
): Promise<HeritageVillage | undefined> {
  // TODO: 后续接入 GET /api/heritage-villages/:id。
  return Promise.resolve(villageById.get(id));
}

export async function prefetchHeritageVillages() {
  await getHeritageVillages();
}
