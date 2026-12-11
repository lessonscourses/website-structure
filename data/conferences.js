// Conferences: Legends flagship evenings (up to 100 investors, stage program + networking).
// Content source: Legends Flagship Miami 2027 speaker concept (December 2026).
// TODO: confirm the exact date, venue and speaker lineup (due 30 December 2026).

const IMG = '/conferences';

// Hero film: the highlights video from the gallery (Yanis on stage, guests at the tables).
export const HERO_VIDEO = 'https://pb.legends.app/api/files/pbc_1321337024/fvf81wi3z8yyqoc/dinner_highlights_52qlnbx1om.mp4';

export const FLAGSHIP = {
  slug: 'miami-2027',
  name: 'Legends Flagship Miami',
  city: 'Miami',
  when: 'February 17, 2027',
  kicker: 'Miami · February 17, 2027 (TBC) · Investors only',
  format: 'Exclusive investor evening',
  hours: '4:00 pm to 10:00 pm',
  lead: 'An invite-only evening for up to 100 active investors. 10 speakers, 2 keynotes and 2 panel discussions, alongside portfolio showcases where investors present the companies they have backed. Food, drinks and open networking.',
  note: 'The exact date and the full speaker lineup will be confirmed by 30 December 2026.',
  hero: `${IMG}/hero.jpg`,
  heroCaption: 'Future Builders by Legends, Dubai, November 2025. The format we bring to Miami.',
  facts: [['100', 'investors'], ['10', 'speakers'], ['6 hrs', 'program and networking']],
};

// The evening in five acts. Item: [time, minutes, kind, title, text]. kind: food | talk | keynote | panel | showcase
export const KINDS = { food: 'Food & drinks', talk: 'Hosts', keynote: 'Keynote', panel: 'Panel', showcase: 'Showcase', net: 'Networking' };
export const ACTS = [
  { from: '4:00', to: '4:45 pm', title: 'Arrive and meet', items: [
    ['4:00 pm', 45, 'food', 'Guests gathering. Food & drinks, first round', 'Food and drinks are served upon arrival. Check in via the Legends app, which opens live attendee profiles, investment mandates and deal interests. 45 minutes of unstructured networking before the first talk.'],
  ] },
  { from: '4:45', to: '6:45 pm', title: 'On stage, part one', items: [
    ['4:45 pm', 15, 'talk', 'Opening remarks', "Welcome address by the hosts and introduction of the evening's 10 speakers."],
    ['5:00 pm', 15, 'keynote', 'Keynote I: Institutional capital in 2027', 'A general partner shares a high-conviction outlook on where institutional capital is deploying next.'],
    ['5:20 pm', 30, 'panel', "Panel discussion I: Frontier tech through the allocator's lens", '30 min plus Q&A. 4 panelists unpack capital allocation across AI, robotics, energy and deep engineering.'],
    ['5:50 pm', 20, 'showcase', 'Portfolio showcase I', '3 active investors present high-conviction portfolio companies: their thesis and current co-investment needs.'],
    ['6:15 pm', 15, 'keynote', "Keynote II: The founder's perspective", 'A seasoned founder with a track record of exits on what truly sets a lead investor apart.'],
  ] },
  { from: '6:45', to: '7:25 pm', title: 'Food, drinks and introductions', items: [
    ['6:45 pm', 40, 'food', 'Food & drinks, second round', 'Second round of food and drinks, paired with open networking. The Legends team facilitates targeted introductions powered by in-app matching.'],
  ] },
  { from: '7:25', to: '8:50 pm', title: 'On stage, part two', items: [
    ['7:25 pm', 30, 'panel', 'Panel discussion II: Cross-border and multi-stage co-investing', '30 min plus Q&A. 4 panelists discuss syndication dynamics between VCs, family offices and private allocators.'],
    ['8:05 pm', 20, 'showcase', 'Portfolio showcase II', '3 more investors take the stage to present vetted deals. Follow-ups and intro requests are routed directly via the Legends app.'],
    ['8:35 pm', 15, 'talk', 'Closing remarks', 'Key takeaways from the hosts as speakers leave the stage and join the guests.'],
  ] },
  { from: '8:50', to: '10:00 pm', title: 'Open networking', items: [
    ['8:50 pm', 70, 'net', 'Open networking until 10:00 pm', 'Drinks, music and unhurried conversations. No formal program, just open networking to wrap up the evening.'],
  ] },
];

// The format: 5 things that define the evening (speaker concept, page 2)
export const FORMAT = [
  ['100', 'Up to 100 seats. Investors only', 'General partners, venture partners, family offices and private investors. Guests are curated through Legends10 dinners and vetted directly by the founders. Every seat is reviewed.'],
  ['10', '10 speakers. 2 keynotes and 2 panel discussions', '15-minute keynotes and 30-minute moderated panel discussions, 4 panelists each, including Q&A. Topics reflect what our network actively backs: AI and frontier technology, energy, and cross-border, multi-stage co-investing.'],
  ['6', 'Portfolio showcase. Investors present what they have backed', '6 investors take the stage for 7 minutes each to present a standout company from their own portfolio: their investment thesis and what the company needs now, whether co-investors, customers or expertise. Pure peer-to-peer deal flow.'],
  ['2', '2 rounds of food and drinks', 'Designed for movement, not a seated dinner. The first round is served as doors open, before the first talk. The second arrives before the second panel discussion. Open networking runs throughout the evening, with an open bar until 10:00 pm.'],
  ['6h', '4:00 pm to 10:00 pm', 'The stage program runs from 4:45 pm to 8:50 pm, followed by drinks, music and open conversations until 10:00 pm. Timing is preliminary and subject to final confirmation.'],
];

// Last 8 Legends10 dinners (as on legends.app/events)
const PB = 'https://pb.legends.app/api/files/pbc_1687431684';
export const RECENT_DINNERS = [
  ['New York', '3 Dec 2026', 'newyork031226', `${PB}/8ubdvd7qpaqo1lq/ny_dinner_b_site_150kb_w30na7z94w.jpg`],
  ['Dubai', '30 Nov 2026', 'dubai301126', `${PB}/0e71i1zual7ndhe/dubai_dinner_site_150kb_cb02v9k55p.jpg`],
  ['Miami', '18 Nov 2026', 'miami191126', `${PB}/8lw7inxjgqnigsq/miami_dinner_site_150kb_eph1ng9gmf.jpg`],
  ['London', '16 Nov 2026', 'london161126', `${PB}/q5142u1jryiixdc/london_dinner_site_150kb_wui9tm595x.jpg`],
  ['New York', '4 Nov 2026', 'newyork041126', `${PB}/85konsn1ndx1qby/ny_dinner_a_site_150kb_az1765oyob.jpg`],
  ['Dubai', '15 Oct 2026', 'dubai-151026', `${PB}/4xvld6gamcf7g7u/legends_dubai_15_october_dinner_site_1_jryyw6fygu.jpg`],
  ['Dubai', '14 Oct 2026', 'dubai-141026', `${PB}/00ygzgeuzspeeth/dubai_14_lounge_site_150kb_s9oesfllxf.jpg`],
  ['Singapore', '8 Oct 2026', 'singapore-081026', `${PB}/sxxpr1szvneou6e/legends_singapore_08_october_dinner_site_1_shbyyrgnni.jpg`],
].map(([city, date, slug, img]) => ({ city, date, img, url: `https://legends.app/events/${slug}` }));

export const PARTNER_INTRO = 'A keynote or a seat on a panel discussion. Leave a request and we will get back to you within 2 business days with your proposed slot and panel lineup.';

export const SPEAKER_GETS = [
  ['Up to 100 investors', 'General partners, family offices and private allocators. Strictly private, no general public.'],
  ['15 to 30 minutes of stage time', 'A solo keynote or a featured panel discussion seat.'],
  ['Curated introductions before and after', 'Pre-event visibility via your profile in the Legends app, with all inbound connection requests routed directly to you afterwards.'],
  ['Video and photo set', 'Your session professionally filmed and edited into ready-to-share clips for your own channels, plus a full photo set.'],
];

export const SPEAKER_BRINGS = [
  ['A soft confirmation by 30 December 2026', 'Just a yes, so we can lock in the date and finalize the lineup together.'],
  ['Your topic, short bio and headshot', 'For the official program and your Legends app profile.'],
  ['Arrival by 3:30 pm', 'A quick 20-minute run-through with the moderators and fellow panelists.'],
  ['Your presence for the evening', 'The most meaningful deals and partnerships happen off stage, during the networking.'],
  ['Travel and accommodation', 'are arranged individually once the date is confirmed.'],
];

export const TEAM = [
  ['Founder', 'Guides the overall vision, speaker topics and key strategic decisions.'],
  ['Event production team', 'Venue, food and drinks, AV production and speaker travel logistics.'],
  ['On-site moderators', 'Keep the stage program sharp, manage timing and guide live Q&A.'],
  ['Marketing & media team', 'Event announcements, the official program, your edited video clips and photo set.'],
  ['Guest relations & app', 'Guest vetting, check-in via the Legends app and post-event introduction requests.'],
];

// Previous conference: Future Builders by Legends, Dubai
export const PAST = {
  name: 'Future Builders by Legends',
  where: 'Dubai, 26 November 2025',
  text: 'Hosted in Dubai during Big 5 Global week, we brought together 70 industry leaders, 10 speakers, 2 panel discussions, a keynote and a curated networking session. Miami takes this proven blueprint further: up to 100 vetted seats, active investors only.',
  stats: [['70', 'industry leaders'], ['10', 'speakers'], ['4 hrs', 'program and networking']],
  gallery: [
    ['panel-discussion', 'Panel discussion'], ['speaker', 'Speaker'], ['moderator', 'Moderator'],
    ['networking-session', 'Networking session'], ['guests', 'Guests'], ['panel-2', 'Panel'],
    ['networking-2', 'Networking'], ['panel-3', 'Panel'], ['food-and-networking', 'Food and networking'],
  ].map(([k, c]) => ({ img: `${IMG}/dubai-${k}.jpg`, caption: c })),
  note: 'Networking session led by Courtyard Playhouse, the corporate training team behind programs for Amazon, Google and Louis Vuitton.',
};

export const PAST_SPEAKERS = [
  ['ali-moghaddam', 'Ali Moghaddam', 'Director, Private Office of H.H. Sheikh Saqr bin Mohamed Al Qasimi'],
  ['mohamed-hasan', 'Mohamed Hasan', 'Director, Energy & Utilities Industry Lead, e& (Etisalat)'],
  ['angad-bedi', 'Angad Bedi', 'Chairman, BCD Global. Top 20 CEOs, India 2024'],
  ['amit-puri', 'Amit Puri', 'Chief Executive Officer, BCD Global'],
  ['mark-olson', 'Mark Olson', 'US Capital Global, family office private investments'],
  ['salwa-arfaoui', 'Dr Salwa Arfaoui', 'CEO Women of Vision; Regional Director, Next Level Real Estate'],
  ['bassel-daly', 'Bassel Daly', 'Investment Director, Mira Developments'],
  ['aida-balas', 'Aida Balaš', 'Development Director, 100architects'],
  ['waleed-hayat', 'Waleed Hayat', 'Founder & CEO, Archnetix; Partner, Robotic Imaging'],
  ['sanu-mathew', 'Sanu Mathew', 'Owner, SEED Engineering'],
].map(([k, name, role]) => ({ name, role, img: `${IMG}/speakers/${k}.jpg` }));

export const NETWORK = {
  stats: [['260+', 'investors in the network'], ['$36B+', 'combined AUM'], ['$1M+', 'average ticket']],
  mix: [['Venture capital', 30], ['Private investors & angels', 23], ['Family offices', 18], ['Private equity & growth', 12], ['Corporates & holdings', 9], ['Private credit & alternatives', 8]],
  sectors: 'Technology & AI 22%, energy & climate 15%, healthcare & biotech 12%, industrials 11%, fintech 10%.',
  flagships: ['Miami', 'New York', 'Los Angeles', 'London', 'Monaco'],
  dinners: ['New York', 'Miami', 'London', 'Dubai', 'Singapore'].map((c) => ({ city: c, img: `${IMG}/dinner-${c.toLowerCase().replace(' ', '-')}.jpg` })),
};

export const DISCLAIMER = 'For information only. This page is not an offer or solicitation to buy or sell securities or any other financial instrument, and is not investment, legal or tax advice. Legends is a private membership network operated by AVELYTH PLATFORM LTD (Cyprus). It is not a broker-dealer, investment adviser or regulated investment firm, and does not arrange, execute or advise on transactions. Members make their own investment decisions and carry out their own due diligence.';

// Hero / format numbers
export const STAGE = [
  ['100', 'seats', 'Investors only. Every seat reviewed by the founders.'],
  ['10', 'speakers', '2 keynotes of 15 minutes, 2 panels of 4 with Q&A.'],
  ['6', 'showcases', 'Investors present a company they backed, 7 minutes each.'],
  ['2', 'rounds of food', 'Designed for movement. Open bar until 10 pm.'],
];

export const AUDIENCE = ['General partners', 'Family offices', 'Allocators', 'Private investors', 'Vetted guests only'];

export const JOURNEY = [
  ['On arrival', 'Check in via the Legends app, which opens live attendee profiles, investment mandates and deal interests.'],
  ['On the night', 'The Legends team facilitates targeted introductions powered by in-app matching.'],
  ['After', 'Follow-ups and intro requests are routed directly via the Legends app.'],
];

export const OUTCOMES = [
  ['Co-investment', 'Partners for the deals you are already working on.'],
  ['Deal flow', 'Six vetted companies presented by the investors who backed them.'],
  ['Capital', 'For what you are building, from people who understand it.'],
  ['Peers', '100 investors at your level, together for one evening.'],
];

export const FAQ = [
  ['Who can attend?', 'Investors only: general partners, venture partners, family offices and private investors. Guests are curated through Legends10 dinners and vetted directly by the founders. Every seat is reviewed.'],
  ['When exactly is it?', 'Tentatively February 17, 2027 in Miami, 4:00 pm to 10:00 pm. The exact date and the venue will be confirmed, together with the full speaker lineup, by 30 December 2026.'],
  ['Can I speak?', 'Yes. A keynote or a seat on a panel discussion: 15-minute keynotes and 30-minute moderated panel discussions, 4 panelists each, including Q&A. Leave a request and we will get back to you within 2 business days with your proposed slot and panel lineup.'],
  ['Can I present a company from my portfolio?', '6 investors take the stage for 7 minutes each to present a standout company from their own portfolio: their investment thesis and what the company needs now, whether co-investors, customers or expertise.'],
  ['Is it filmed?', 'Yes. Speaker sessions are professionally filmed and edited into ready-to-share clips, plus a full photo set.'],
];

// ===== Hub (/conferences) =====
// Page versions of the Miami flagship, to pick one. TODO: keep the chosen one at /conferences/miami, delete the others.
export const MIAMI_VERSIONS = [
  ['A', '/conferences/miami', 'Legends10 style', 'Same blocks as a Legends10 dinner page: video, fact strip, tables, form.'],
  ['B', '/conferences/miami-b', 'Night', 'Dark, cinematic. The evening as five acts you swipe through, the seating as a floor plan.'],
];

export const PLANNED = [
  { city: 'New York', when: '2027', img: `${IMG}/dinner-new-york.jpg` },
  { city: 'Los Angeles', when: '2027', img: `${IMG}/hero.jpg` },
  { city: 'London', when: '2027', img: `${IMG}/dinner-london.jpg` },
  { city: 'Monaco', when: '2027', img: `${IMG}/dubai-food-and-networking.jpg` },
];
