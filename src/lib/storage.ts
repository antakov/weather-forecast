const KEY = 'weather.history.v1';

export type HistoryItem = { id: string; city: string; ts: number };

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  localStorage.setItem(KEY, JSON.stringify(items));
}
