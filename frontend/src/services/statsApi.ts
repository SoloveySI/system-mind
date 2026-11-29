import type { Stats } from "../types/stats";
import { getGuestId } from "../utils/guest";

const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

// Статистика текущего «гостя» (определяется по коду, который хранится в браузере)
export async function fetchMyStats(): Promise<Stats> {
  const response = await fetch(`${API_URL}/me/stats`, {
    headers: { "x-guest-id": getGuestId() },
  });
  if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
  return (await response.json()) as Stats;
}
