// Safe fetch helper - never throws, always returns valid data
export async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) return fallback;
    const data = await res.json();
    return data ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeArray<T>(val: any): T[] {
  return Array.isArray(val) ? val : [];
}

export function safeObject(val: any): Record<string, any> {
  return val && typeof val === 'object' && !Array.isArray(val) ? val : {};
}
