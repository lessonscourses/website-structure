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
  text: 'A New York venture fund investing across the space industry, with a focus on the Moon and Mars.',
};

export const SECTOR_EVENTS = [
  {
    slug: 'newyork140127', city: 'New York', day: 14, dow: 'Thu', month: 'January', year: 2027, iso: '2027-01-14',
    img: `${PB}/pbc_1687431684/3ekp0dcj4zcu2hv/legends_new_york_12_01_l1xlmkhvhb.webp`,
    // Hero film: the assets record with this slug (uploaded in the site admin). If the lookup fails, `video` below (the earlier detail cut) is used.
    videoAsset: 'legends-mars-final-dissolve-720p',
    video: `${PB}/pbc_1321337024/bbfxfpypxb161o6/legends_mars_detail_720p_762ejx3k9a.mp4`,
    // Role, bio and portrait from the New York, 3 Dec 2026 moderator brief (Alex was a guest there).
    guest: {
      name: 'Alex Burg', role: 'Founder & Managing Partner, The Mars Fund', photo: '/sector/alex-burg-cut.webp', linkedin: 'https://www.linkedin.com/in/alexanderburg/',
      bio: [
        'Alex founded The Mars Fund, a New York venture fund investing across the space industry with a focus on the Moon and Mars. Its first investment is Symphony Space, which is building a modular robotic space station.',
        'He came to investing as an engineer: nine years on NASA human spaceflight programmes at Bryce Space and Technology, and Senior Engineer at The Aerospace Corporation. At the dinner he shares where capital in space is going and what is investable today.',
      ],
      // Four cards under the guest block: big word, short line.
      facts: [
        ['2025', 'Founded The Mars Fund in New York'],
        ['Moon & Mars', 'The fund\u2019s focus across the space industry'],
        ['9 years', 'On NASA human spaceflight programmes at Bryce Space and Technology'],
        ['Symphony Space', 'First investment: a modular robotic space station'],
      ],
    },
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
  // Funds whose investors came to past Legends10 dinners (New York, London, Miami, Dubai). Black logos on transparent,
  // from the guest logo database; h is the display height in px so wide and square logos look the same size.
  funds: [
    { name: 'Nodenza Venture Partners', logo: '/funds/nodenza-venture-partners.png', h: 29 },
    { name: 'Private Office Ventures', logo: '/funds/private-office-ventures.png', h: 62 },
    { name: 'Sakal Group Family Office', logo: '/funds/sakal-group-family-office.png', h: 62 },
    { name: 'Begin Capital', logo: '/funds/begin-capital.png', h: 34 },
    { name: 'Eight Peaks Group', logo: '/funds/eight-peaks-group.png', h: 33 },
    { name: 'Founders Capital', logo: '/funds/founders-capital.png', h: 44 },
    { name: 'Malveira Capital', logo: '/funds/malveira-capital.png', h: 34 },
    { name: 'Resolve Capital', logo: '/funds/resolve-capital.png', h: 62 },
    { name: 'Ascendo Venture Capital', logo: '/funds/ascendo-vc.png', h: 43 },
    { name: 'Brahmin Partners', logo: '/funds/brahmin-partners.png', h: 43 },
    { name: 'LongevityTech.fund', logo: '/funds/longevitytech-fund.png', h: 62 },
    { name: 'Naples Technology Ventures', logo: '/funds/naples-technology-ventures.png', h: 42 },
    { name: 'Parkway Venture Capital', logo: '/funds/parkway-venture-capital.png', h: 31 },
    { name: 'Faculty Group', logo: '/funds/faculty-group.png', h: 32 },
    { name: 'InCred Global Wealth', logo: '/funds/incred-global-wealth.png', h: 50 },
    { name: 'TVM Ventures', logo: '/funds/tvm-ventures.png', h: 29 },
    { name: 'BitBull Capital', logo: '/funds/bitbull-capital.png', h: 41 },
    { name: 'EM Capital', logo: '/funds/e-m-capital.png', h: 35 },
    { name: 'GPO Fund', logo: '/funds/gpo-fund.png', h: 62 },
    { name: 'Holistic Capital', logo: '/funds/holistic-capital.png', h: 54 },
    { name: 'Koru Capital', logo: '/funds/koru-capital.png', h: 38 },
    { name: 'The Mars Fund', logo: '/funds/the-mars-fund.png', h: 50 },
  ],
  // Highlights film (supplied 28 Dec); photos are the inner event photos already on the site. The bottom-left one is unchanged.
  video: '/sector/dinners/legends10-dinners.mp4',
  poster: '/sector/dinners/legends10-dinners-poster.jpg',
  photos: [
    `${PB}/pbc_1687431684/85konsn1ndx1qby/legends_new_york_recap_dinner_table_3tktd2csag.jpg`,
    `${PB}/pbc_1687431684/8ubdvd7qpaqo1lq/legends_new_york_03_december_dinner_fvf85ixgup.webp`,
    `${R}/j5ysar1xh9ugwyz/dinner_gallery_3_v1qn83k1rg.jpg`,
    `${PB}/pbc_1687431684/8lw7inxjgqnigsq/photo_2026_11_19_12_18_20_ezu1umilrm.jpg`,
  ],
  // TODO: short quotes from past guests (name, role, one line each). The block shows them once this list is filled.
  quotes: [],
};

// TEMPORARY example card for the "Past" block on /sector until the first sector dinner has happened. Replace with real past dinners.
export const SECTOR_PAST = [
  { url: '/sector', img: PROOF.photos[0], label: 'Example', title: 'Investing in AI infrastructure', speaker: 'Special guest', role: 'Name to be added', date: 'Example card' },
];
