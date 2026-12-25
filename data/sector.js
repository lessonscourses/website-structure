// Invest Sector: private dinners for up to 10 investors around one sector, with a special guest
// who is the expert at the table. Pages: /sector (list) and /sector/<slug> (one dinner).
// To add a dinner: copy an entry. Media is on pb.legends.app (same files as the live Legends10 pages).

const PB = 'https://pb.legends.app/api/files';

// The sector of the current dinners. Numbers are sourced, keep the source line when you change them.
export const SPACE = {
  key: 'space',
  name: 'Space economy',
  title: 'Investing in the space economy',
  short: 'The space economy',
  lead: 'Space has moved from government budgets to private balance sheets. Launch is cheaper, satellites have become infrastructure, and the companies building on top of them are raising serious capital.',
  stats: [
    ['$686B', 'global space economy in 2025, up 12% in one year'],
    ['$1.8T', 'expected size of the space economy by 2035'],
    ['9%', 'average yearly growth to 2035, faster than global GDP'],
  ],
  source: 'Sources: Space Foundation, The Space Report 2026; World Economic Forum and McKinsey, Space: The $1.8 Trillion Opportunity (2024).',
};

// The fund that joins as special guest. TODO: confirm the description and add the logo from the fund's deck.
export const MARS_FUND = {
  name: 'The Mars Fund',
  text: 'A venture fund investing in the space economy.',
};

export const SECTOR_EVENTS = [
  {
    slug: 'newyork140127', city: 'New York', day: 14, dow: 'Thu', month: 'January', year: 2027, iso: '2027-01-14',
    img: `${PB}/pbc_1687431684/3ekp0dcj4zcu2hv/legends_new_york_12_01_l1xlmkhvhb.webp`,
    video: `${PB}/pbc_1321337024/rtp08meg2xtt0oh/hero_new_york_vtov57g064.mp4`,
    // TODO: role and photo of Alex Burg from The Mars Fund deck
    guest: { name: 'Alex Burg', role: 'The Mars Fund', photo: null },
  },
  {
    slug: 'boston270127', city: 'Boston', day: 27, dow: 'Wed', month: 'January', year: 2027, iso: '2027-01-27',
    img: `${PB}/pbc_1687431684/rnz8oz1ssnk9t1b/legends_boston_27_01_x1msxlwtm0.webp`,
    video: null,
    // TODO: name, role and photo of the Boston special guest from The Mars Fund
    guest: { name: null, role: 'The Mars Fund', photo: null },
  },
].map((e) => ({
  ...e, sector: SPACE, fund: MARS_FUND, time: '19:00–22:00', seats: 10,
  url: `/sector/${e.slug}`, week: SPACE.short, guestName: e.guest.name || `${MARS_FUND.name} special guest`,
}));

export const sectorEvent = (slug) => SECTOR_EVENTS.find((e) => e.slug === slug);
export const sectorUpcoming = (now = new Date()) => SECTOR_EVENTS.filter((e) => new Date(e.iso + 'T23:59:59Z') >= now);

// "Private investor dinners since 2025": the same proof as the live Legends10 pages.
const R = `${PB}/pbc_1321337024`;
export const PROOF = {
  text: 'Up to 10 guests, so every investor talks to every other investor.',
  // Logos of funds whose investors came to past dinners. Put the files in public/funds/ and set logo, e.g. '/funds/incred.svg'.
  // Until a logo is set, the name is shown as a wordmark in the same running line.
  funds: [
    { name: 'InCred Global Wealth', logo: null },
    { name: 'Parkway Venture Capital', logo: null },
    { name: 'Begin Capital', logo: null },
    { name: 'BitBull Capital', logo: null },
  ],
  video: `${R}/fvf81wi3z8yyqoc/dinner_highlights_52qlnbx1om.mp4`,
  poster: `${R}/ibqif2nbm23j36g/dinner_highlights_poster_fz0fx8gdum.jpg`,
  photos: [
    `${R}/q7p5wto7oxegi1b/dinner_gallery_1_oe0azd883a.jpg`,
    `${R}/dhzi77i4cqurxn3/dinner_gallery_2_ytmagz4bcc.jpg`,
    `${R}/j5ysar1xh9ugwyz/dinner_gallery_3_v1qn83k1rg.jpg`,
    `${R}/l2l7oi2iv5w75uf/dinner_gallery_4_aod2jdh0f7.jpg`,
  ],
  // TODO: short quotes from past guests (name, role, one line each). The block shows them once this list is filled.
  quotes: [],
};

// TEMPORARY example card for the "Past" block on /sector until the first sector dinner has happened. Replace with real past dinners.
export const SECTOR_PAST = [
  { url: '/sector', img: PROOF.photos[0], label: 'Example', title: 'Investing in AI infrastructure', speaker: 'Special guest', role: 'Name to be added', date: 'Example card' },
];
