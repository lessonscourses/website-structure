// Looks up a file in the PocketBase "assets" collection by its slug (pb.legends.app admin: assets → slug, file, folder)
// and returns its public URL, or null if the record is missing or the request fails. Re-fetched every hour (ISR),
// so a newly uploaded asset shows up without a new deploy.
const PB = 'https://pb.legends.app';

export async function assetUrl(slug) {
  if (!slug) return null;
  try {
    const q = new URLSearchParams({ filter: `slug="${slug}"`, perPage: '1' });
    const res = await fetch(`${PB}/api/collections/assets/records?${q}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const r = (await res.json()).items?.[0];
    const file = Array.isArray(r?.file) ? r.file[0] : r?.file;
    return file ? `${PB}/api/files/${r.collectionId}/${r.id}/${encodeURIComponent(file)}` : null;
  } catch {
    return null;
  }
}
