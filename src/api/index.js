// Simulates a real backend by reading the sample data (public/ads.json, a list of pages of ads).
// Override the location with VITE_API_URL.

const DATA_URL = import.meta.env.VITE_API_URL || '/ads.json';

async function loadPages() {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`Could not load the ads (HTTP ${res.status})`);
  return res.json();
}

/** Returns one page `{ page, total_pages, ads }` (1-based). Rejects when the page does not exist. */
export async function listItems(page = 1) {
  const pages = await loadPages();
  const number = Number(page);
  if (Number.isInteger(number) && number > 0 && number <= pages.length) {
    return pages[number - 1];
  }
  throw new Error('Page not found');
}

/** Returns the ad with the given id from any page. Rejects when it does not exist. */
export async function getItem(id) {
  const pages = await loadPages();
  for (const page of pages) {
    const item = page.ads.find((ad) => ad.id === id);
    if (item) return item;
  }
  throw new Error('Item not found');
}
