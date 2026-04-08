import type { Animal } from "@/types/animal";

/** バックエンド API のベース URL（.env で上書き可） */
export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function fetchAnimals(): Promise<Animal[]> {
  const res = await fetch(`${API_BASE}/api/animals`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`動物データの取得に失敗しました (${res.status})`);
  }
  return res.json();
}
