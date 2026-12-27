import { MINERALS_SEED, type MineralSeed } from "@/lib/site-data";

export type MineralSpec = { label: string; value: string };

export type MineralView = MineralSeed & {
  id?: string;
};

export async function getPublishedMinerals(): Promise<MineralView[]> {
  return MINERALS_SEED.filter((m) => m.published)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((m) => ({ ...m }));
}

export async function getMineralBySlug(
  slug: string
): Promise<MineralView | null> {
  const match = MINERALS_SEED.find((m) => m.slug === slug && m.published);
  return match ? { ...match } : null;
}

export async function getRelatedMinerals(
  slug: string,
  limit = 3
): Promise<MineralView[]> {
  const all = await getPublishedMinerals();
  return all.filter((m) => m.slug !== slug).slice(0, limit);
}
