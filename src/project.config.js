// Mozaika by Biograpi Living. Measurements and wording for the site live in this file.
// Source: biograpi.ge project page (23 floors; -1 to 4 commercial and parking, 5 to 22 residential)
// and the Bitrix24 catalogue (section MOZAIKA): 184 apartments on floors 5-22.

export const PROJECT = {
  id: 'mozaika',
  commitMeta: 'mozaika-commit',
  storage: {
    lang: 'mozaika-lang',
    overview: 'mozaika-overview',
    chunk: 'mozaika-chunk-reload',
  },
  siteUrl: 'https://mozaika.biograpi.ge/',
  name: { ka: 'მოზაიკა', en: 'Mozaika', ru: 'Мозаика' },
  brandLine: { ka: 'ბიოგრაფი ლივინგ', en: 'Biograpi Living', ru: 'Биографи Ливинг' },
  // No 3D model yet: there are no floor plans, so the site is the render view, the floor list and the cards.
  has3d: false,
  // The roof "apartment types" shortcut needs apartment types, which the catalogue does not have.
  roofTypes: false,
  // One residential building. The id is the site block code.
  block: { id: 'MZ' },
  blocks: [
    { id: 'MZ', top: 22, mark: 'M', name: { ka: 'მოზაიკა', en: 'Mozaika', ru: 'Мозаика' }, storeys: { ka: 'სართულები 5–22', en: 'Floors 5–22', ru: 'Этажи 5–22' } },
  ],
  geometry: {
    // biograpi.ge: 23 floors; -1 to 4 commercial and parking, 5 to 22 residential.
    aboveGround: 22,
    belowGround: 1,
    residentialFrom: 5,
    residentialTo: 22,
    apartmentsPerFloor: 11,
    // Not published. Kept only so shared helpers have a number; the site shows no heights.
    floorToFloorM: 3.2,
    firstResidentialElevationM: 16,
    ceilingM: 3.0,
    podiumTopM: 16,
  },
  podium: {
    commercial: 'ground',
  },
  plates: { P: Array.from({ length: 18 }, (_, i) => i + 5) },
  map: {
    // Gazapkhuli Street, Saburtalo (OSM street centre, not the building).
    lat: 41.730066,
    lng: 44.7413021,
    google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Gazapkhuli St 10, Saburtalo, Tbilisi'),
  },
  // As published on biograpi.ge (project page: "გაზაფხულის ქ. N10", "Gazapkhuli St. N10", "ул. Газапхули, N10").
  address: {
    ka: 'გაზაფხულის ქ. N10, საბურთალო, თბილისი',
    en: 'Gazapkhuli St. N10, Saburtalo, Tbilisi',
    ru: 'ул. Газапхули, N10, Сабуртало, Тбилиси',
  },
  contact: {
    phone: '0322 500 505',
    tel: 'tel:+995322500505',
    whatsappPhone: '577 35 35 81',
    whatsapp: 'https://api.whatsapp.com/send?phone=995577353581',
  },
  lead: { url: '' },
};

export const BLOCK_IDS = PROJECT.blocks.map((b) => b.id);
export const blockInfo = (id) => PROJECT.blocks.find((b) => b.id === id) || null;
export const blockTop = (id) => blockInfo(id)?.top ?? PROJECT.geometry.residentialTo;

export function floorElevation(floor) {
  const g = PROJECT.geometry;
  if (floor >= g.residentialFrom && floor <= g.residentialTo) {
    return Math.round((g.firstResidentialElevationM + (floor - g.residentialFrom) * g.floorToFloorM) * 100) / 100;
  }
  if (floor === 1) return 0;
  return null;
}

export function floorTop(floor) {
  const g = PROJECT.geometry;
  const base = floorElevation(floor);
  if (base == null) return null;
  if (floor < g.residentialTo) return floorElevation(floor + 1);
  return Math.round((base + g.ceilingM) * 100) / 100;
}

export function plateOf(floor) {
  const f = Number(floor);
  return Object.keys(PROJECT.plates).find((k) => PROJECT.plates[k].includes(f)) || null;
}
