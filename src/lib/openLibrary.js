export function coverUrl(cover_i, size = "M") {
  if (!cover_i) return "https://via.placeholder.com/140x200?text=No+Cover";
  return `https://covers.openlibrary.org/b/id/${cover_i}-${size}.jpg`;
}

export async function fetchWorkDetails(workKey) {
  try {
    const res = await fetch(`https://openlibrary.org${workKey}.json`);
    if (!res.ok) return null;
    const data = await res.json();
    return data;
  } catch (e) {
    console.error("fetchWorkDetails error:", e);
    return null;
  }
}
