// Curated, real, freely-licensed (Unsplash License — free for commercial use,
// no attribution required) photos of yachts, boats, ships, and marinas.
// Deterministic pickers below cycle through these based on an id so that a
// grid of yachts/marinas each shows a *different* photo instead of one
// repeated placeholder.

const url = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const YACHT_PHOTOS = [
  { id: '1567899378494-47b22a2ae96a', alt: 'White and black yacht moored near a green shoreline' },
  { id: '1528154291023-a6525fabe5b4', alt: 'Aerial photo of a white yacht on calm turquoise water' },
  { id: '1523496922380-91d5afba98a3', alt: "Bird's-eye view of a yacht on open water" },
  { id: '1559385301-0187cb6eff46', alt: 'Close-up of a luxury motor yacht hull' },
  { id: '1569263979104-865ab7cd8d13', alt: 'White and black cruise yacht at sea' },
  { id: '1562281302-809108fd533c', alt: 'White and gold yacht at anchor' },
  { id: '1604737637145-48cc31d160eb', alt: 'White and red boat cruising during daytime' },
  { id: '1616207133639-cd5e4db9859f', alt: 'White and brown motor yacht on the sea' },
  { id: '1621277224630-81d9af65e40c', alt: 'White and blue cruise yacht on blue water' },
  { id: '1535024966840-e7424dc2635b', alt: "Bird's-eye photo of a yacht underway" },
  { id: '1598737285721-29346a5c9278', alt: 'White ship at sea under a blue sky' },
  { id: '1605281317010-fe5ffe798166', alt: 'White and blue yacht under a clear sky' },
  { id: '1699311401054-f22f33f5b9ae', alt: 'Aerial view of a yacht anchored offshore' },
  { id: '1674606867042-2aa3581c1bb5', alt: 'Large white yacht in the middle of the ocean' },
  { id: '1614350391736-ed8619d63c06', alt: 'White and black yacht on the blue sea' },
];

export const MARINA_PHOTOS = [
  { id: '1587365001066-8263b7061a38', alt: 'Marina with a white boat moored at the dock' },
  { id: '1541777594744-addc2de9d110', alt: 'White sailboat moored in a marina' },
  { id: '1608393570755-cb5c47684686', alt: 'Boats moored in a marina under a grey sky' },
  { id: '1595973641416-35ae8a6eb1d3', alt: 'Rows of boats docked in a marina' },
  { id: '1548689572-a7eacaf43534', alt: 'Boats parked side by side in a marina' },
  { id: '1503200653465-b0a95c5c9816', alt: 'Boat moored near a marina dock' },
  { id: '1492549310718-a35f83ff1aca', alt: 'White boats lined up in a harbor' },
  { id: '1615642847532-46622fd5a38e', alt: 'Silhouette of a boat in a marina at sunset' },
  { id: '1547205725-2a24bf99d0b8', alt: 'Marina full of moored boats' },
  { id: '1517696522815-46a004b80a2d', alt: 'Aerial photo of a marina full of yachts' },
  { id: '1559818003-d08b891edeb3', alt: 'Group of boats parked in a marina' },
  { id: '1561034406-a70163b90e69', alt: 'Aerial photo of a marina and coastline' },
  { id: '1480951904597-5387d1c232da', alt: 'Yachts moored along a marina dock' },
  { id: '1568682057239-760834b6ce63', alt: 'White boat moored in a marina during the day' },
];

function pickFrom(list, seed, width) {
  const key = typeof seed === 'string'
    ? Array.from(seed).reduce((acc, c) => acc + c.charCodeAt(0), 0)
    : Number(seed) || 0;
  const photo = list[Math.abs(key) % list.length];
  return { src: url(photo.id, width), alt: photo.alt };
}

export function yachtPhoto(seed, width = 800) {
  return pickFrom(YACHT_PHOTOS, seed, width);
}

export function marinaPhoto(seed, width = 800) {
  return pickFrom(MARINA_PHOTOS, seed, width);
}

// A distinct yacht photo for each index — used for building small galleries
// (e.g. the Yacht Show page) where several *different* images should appear
// together for the same yacht.
export function yachtGallery(seed, count = 4, width = 1200) {
  const key = typeof seed === 'string'
    ? Array.from(seed).reduce((acc, c) => acc + c.charCodeAt(0), 0)
    : Number(seed) || 0;
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const photo = YACHT_PHOTOS[(Math.abs(key) + i) % YACHT_PHOTOS.length];
    out.push({ src: url(photo.id, width), alt: photo.alt });
  }
  return out;
}
