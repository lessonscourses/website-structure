import Crumbs from '@/components/Crumbs';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeatTable from '@/components/SeatTable';
import { assetUrl } from '@/lib/asset';
import { SECTOR_EVENTS, sectorEvent, sectorUpcoming, PROOF } from '@/data/sector';
import { PRIVACY_URL, TERMS_URL } from '@/data/links';
import '../../sector.css';

// Invest Sector dinner: one sector, a special guest who is the expert at the table, up to 10 investors.
// Order of blocks: hero (topic first), special guest, the sector + dinners since 2025, apply,
// reviewed personally, what investors come for / who you'll meet, the evening, more dates, FAQ, apply again.
export const dynamicParams = false;
export const generateStaticParams = () => SECTOR_EVENTS.map((e) => ({ slug: e.slug }));
export async function generateMetadata({ params }) {
  const e = sectorEvent((await params).slug);
  return e ? { title: `${e.sector.title} - investor dinner in ${e.city}, ${e.day} ${e.month.slice(0, 3)} ${e.year} | Legends`, description: `Private dinner for up to 10 investors in ${e.city} on ${e.sector.short.toLowerCase()}, with ${e.fund.name} as special guest.` } : {};
}

const Arr = ({ c = 'arr' }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const DAY = { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri' };
// Third value: the outlined word shown behind each reason
const COME = [['Sector insight', 'A first-hand view of where capital in the space economy is going.', 'Insight'], ['Deal flow', 'Deals that never reach the open market.', 'Deals'], ['Co-investment', 'Co-investors who follow the same sector.', 'Co-invest'], ['Peers', 'Investors at your level, in the cities you work in.', 'Peers']];
// Inner photos from other Legends10 dinners on the site (Singapore, Dubai 14 and 15 Oct) and the New York dinner photo already in the repo, not covers and not the ones in the "since 2025" gallery
const EVP = 'https://pb.legends.app/api/files/pbc_1687431684';
const GUESTS = [['Family offices', 'Principals and investment teams. Direct deals, funds, private markets.', `${EVP}/sxxpr1szvneou6e/legends_singapore_08_october_gallery_01_emvzsmot6a.jpg`], ['CIOs & institutions', 'Allocators of institutional capital.', `${EVP}/00ygzgeuzspeeth/legends_dubai_14_october_gallery_01_0ufybsm4jq.jpg`], ['GPs & LPs', 'GPs and the LPs backing them.', `${EVP}/4xvld6gamcf7g7u/legends_dubai_15_october_gallery_01_71ws7sa0un.jpg`], ['Private investors', 'Investing their own capital, directly.', '/conferences/dinner-new-york.jpg']];

export default async function SectorDinner({ params }) {
  const ev = sectorEvent((await params).slug);
  if (!ev) notFound();
  const e = { ...ev, video: (await assetUrl(ev.videoAsset)) || ev.video };
  const S = e.sector, G = e.guest, F = e.fund;
  const who = G.name ? `${G.name} of ${F.name}` : F.name;
  const others = sectorUpcoming().filter((x) => x.slug !== e.slug);
  const EVENING = [
    ['19:00', 'Arrival', 'Meet the other guests.'],
    ['19:30', 'Introductions', 'Who you are, what you invest in.'],
    ['20:00', 'Dinner and open conversation', 'Deals, market views, what you are working on.'],
    ['20:45', 'The expert’s view', `The moderator brings in ${who} on ${S.short.toLowerCase()}. Questions welcome.`],
    ['22:00', 'Close', 'Intros follow for anyone you want to stay in touch with.'],
  ];
  const QA = [
    ['Who pays for dinner?', 'Dinner is covered for every confirmed guest.'],
    ['Is this a pitch event?', `No. Networking comes first. ${F.name} joins as the special guest and shares an expert view on the sector. Nobody pitches you.`],
    ['Do I need to invest in space already?', 'No. We look for investors who plan to allocate capital in 2027 and are open to venture funds and to space.'],
    ['Who else will be there?', 'Up to 10 active investors: family offices, allocators, GPs, LPs and private investors. Every guest is reviewed before a seat is confirmed.'],
    ['Where is the venue?', `A private venue in ${e.city}. Shared after your seat is confirmed.`],
    ['Can I bring a colleague?', 'Seats are for investors only. A colleague who invests can apply separately.'],
    [`Can’t make ${e.day} ${e.month}?`, `Tell us, and we’ll keep you in mind for the next ${S.short.toLowerCase()} dinner.`],
  ];
  return (
    <>
      <Header dark cta={{ href: '#apply', label: 'Apply for a seat' }} />
      <div className="evp sx">

      {/* ===== 1. Hero: the topic first ===== */}
      <section className="eh">
        <div className="wrap cb-wrap"><Crumbs dark items={[['Invest Sector', '/sector'], [e.city]]} /></div>
        <div className="eh-bg" aria-hidden="true">
          {e.video
            ? <video autoPlay muted loop playsInline preload="auto" poster={e.img}><source src={e.video} type="video/mp4" /></video>
            : <img src={e.img} alt="" />}
          <i className="eh-shade" />
        </div>
        <div className="eh-city" data-drift aria-hidden="true">{Array.from({ length: 6 }, () => 'SPACE').join(' · ')} ·</div>
        <div className="wrap eh-in">
          <p className="eh-when rv">{e.city} · {DAY[e.dow]}, {e.month} {e.day} · 7–10 PM · By application</p>
          <h1 className="eh-h rv d1"><b>{S.title}.</b></h1>
          <p className="eh-lead rv d2">A private investor dinner in {e.city} with {F.name} as special guest. Up to 10 vetted investors, dinner on us.</p>
          <a className="btn gold big rv d3" href="#apply">Apply for a seat <Arr /></a>
          <p className="eh-note rv d3">Every seat goes through a short call.</p>
        </div>
      </section>
      <div className="tk2 sx-tk"><div className="wrap"><dl>
        <div><dt>Date</dt><dd>{DAY[e.dow]}, {e.day} {e.month} {e.year}</dd></div>
        <div><dt>Time</dt><dd>{e.time}</dd></div>
        <div><dt>Special guest</dt><dd>{F.name}</dd></div>
        <div><dt>Venue</dt><dd>Shared once your seat is confirmed</dd></div>
        <div><dt>Guests</dt><dd>Up to 10 investors</dd></div>
      </dl></div></div>

      {/* ===== 2. Special guest and expert at the table ===== */}
      <section className="sec" id="guest"><div className="wrap">
        <div className="sx-guest">
          <figure className={'sx-g-ph rv' + (G.photo ? '' : ' empty')}>
            {G.photo ? <img src={G.photo} alt={G.name} /> : <span>{F.name}</span>}
            {G.linkedin && <a className="sx-g-li" href={G.linkedin} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>{G.name} on LinkedIn</a>}
          </figure>
          <div className="sx-g-tx">
            <p className="sx-g-k rv">Special guest</p>
            <h2 className="sx-g-name rv">{G.name || F.name}</h2>
            <p className="sx-g-role rv d1">{G.name ? G.role : 'Name to be announced'}</p>
            {(G.bio || [`${F.name} is ${F.text.charAt(0).toLowerCase() + F.text.slice(1)}`]).map((t) => <p key={t} className="lead rv d1">{t}</p>)}
            <img className="sx-g-logo rv d2" src="/funds/the-mars-fund.png" alt={F.name} />
          </div>
        </div>
        {G.facts && <ul className="sx-g-facts">{G.facts.map(([b, t], i) => <li key={b} className={'rv d' + (i % 4)}><b>{b}</b><span>{t}</span></li>)}</ul>}
      </div></section>

      {/* ===== 3. The sector, then the proof: dinners since 2025 ===== */}
      <section className="sx-topic"><div className="wrap">
        <div className="sx-t-h">
          <h2 className="h2 rv">Why {S.short.toLowerCase()}</h2>
          <p className="lead rv d1">{S.lead}</p>
        </div>
        <ul className="sx-stats">{S.stats.map(([n, t], i) => <li key={t} className={'rv d' + i}><b>{n}</b><span>{t}</span></li>)}</ul>
        <p className="sx-src rv">{S.source}</p>
      </div></section>

      <section className="sec" id="dinners" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="sec-head rv"><h2 className="h2">Private investor dinners since 2025</h2><p className="lead">{PROOF.text}</p></div>
        <div className="mgal mgal-v rv">
          <div className="v"><video autoPlay muted loop playsInline poster={PROOF.poster}><source src={PROOF.video} type="video/mp4" /></video><span className="play"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg></i>Watch the highlights</span></div>
          {PROOF.photos.map((p) => <div key={p} className="ph" style={{ backgroundImage: `url(${p})` }} />)}
        </div>
        {PROOF.quotes.length > 0 && <ul className="sx-quotes">{PROOF.quotes.map(([q, n, r]) => <li key={n} className="rv"><blockquote>“{q}”</blockquote><span><b>{n}</b>{r}</span></li>)}</ul>}
      </div></section>
      <section className="sx-logos" id="guests" aria-label="Funds whose investors have joined our dinners">
        <div className="sx-mq"><div className="sx-mq-t">{[0, 1].map((k) => PROOF.funds.map((f) => <span key={k + f.name} aria-hidden={k > 0 || undefined}><img src={f.logo} alt={k ? '' : f.name} style={{ height: f.h }} loading="lazy" /></span>))}</div></div>
      </section>

      {/* ===== 4. Apply ===== */}
      <section className="sec" id="apply" style={{ paddingTop: 0 }}><div className="wrap inv2">
        <div className="inv-card rv">
          <h2>Up to 10 seats, each confirmed personally</h2>
          <p>We would rather leave a seat empty than give it to the wrong guest.</p>
          <SeatTable />
          <figure className="inv-q">
            <blockquote>“Every deal I regret started with the wrong introduction. Every deal I’m proud of started with the right one.”</blockquote>
            <figcaption><img src="/brand/yanis.webp" alt="Yanis Chkhatval" /><span><b>Yanis Chkhatval</b>Private investor and entrepreneur, founder of Legends</span></figcaption>
          </figure>
        </div>
        <div className="inv-form rv d1">
          <form className="af" data-form="invite" data-event={e.slug}>
            <input type="hidden" name="dinner" value={e.slug} /><input type="hidden" name="sector" value={S.key} />
            <label className="af-field"><span>Full name</span><input name="name" required placeholder="Your full name" autoComplete="name" /></label>
            <div className="af-row">
              <label className="af-field"><span>Email</span><input name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label>
              <label className="af-field"><span>WhatsApp</span><input name="phone" type="tel" required placeholder="+1 ..." autoComplete="tel" /></label>
            </div>
            <label className="af-field"><span>LinkedIn <em>(optional)</em></span><input name="linkedin" placeholder="linkedin.com/in/..." /></label>
            <div className="af-row">
              <label className="af-field"><span>Allocating capital in 2027?</span><select name="allocating_2027" required defaultValue=""><option value="" disabled>Choose</option><option>Yes</option><option>No</option><option>Not sure yet</option></select></label>
              <label className="af-field"><span>Open to venture funds and space?</span><select name="open_to_space" required defaultValue=""><option value="" disabled>Choose</option><option>Yes</option><option>No</option><option>Not sure yet</option></select></label>
            </div>
            <label className="af-check"><input type="checkbox" name="investor" required /><span>I confirm I’m an <b>investor</b>: I invest my own capital or on behalf of a family office, fund or institution, and Legends may call, text or WhatsApp me about this request, to confirm my seat. Calls may be recorded.</span></label>
            <button className="btn gold big" type="submit">Apply for a seat <Arr /></button>
            <p className="af-legal"><b>Submission does not guarantee a seat.</b> By submitting, you agree to our <a href={TERMS_URL}>Terms</a> and <a href={PRIVACY_URL}>Privacy</a>.</p>
          </form>
          <div className="inv-done" hidden><h3>Request received</h3><p>We review every request personally and will be in touch to confirm your seat.</p></div>
          <ol className="af-steps"><li><b>01</b>Apply</li><li><b>02</b>Review</li><li><b>03</b>Seat confirmed</li><li><b>04</b>Venue shared</li></ol>
        </div>
      </div></section>

      {/* ===== 5. Every guest is reviewed personally ===== */}
      <section className="sec" id="reviewed" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-head rv"><h2 className="h2">Every guest is reviewed personally</h2><p className="lead">We speak with every investor before confirming a seat, so everyone at the table is there to invest, not to sell.</p></div>
        <ol className="sx-rev">
          {[['Before', 'Guest profiles before you arrive: roles, focus, check sizes.'], ['During', 'Short intros, the expert’s view, open conversation.'], ['After', 'Intros to anyone you want to follow up with.']].map(([h, p], i) => <li key={h} className={'rv d' + i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{h}</h3><p>{p}</p></li>)}
        </ol>
      </div></section>

      {/* ===== 6. What investors come for (2x2 grid, outlined word behind each reason) / who you'll meet (photo cards) ===== */}
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-head rv"><h2 className="h2">What investors come for</h2></div>
        <div className="sx-come2">{COME.map(([h, p, w], i) => <div key={h} className={'rv d' + i}><span aria-hidden="true">{w}</span><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></section>
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-head rv"><h2 className="h2">Who you’ll meet</h2><p className="lead">Investors only. No brokers, no service providers, nobody pitching you.</p></div>
        <div className="sx-who">{GUESTS.map(([h, p, img], i) => <div key={h} className={'rv d' + i}><img src={img} alt="" loading="lazy" /><div><h3>{h}</h3><p>{p}</p></div></div>)}</div>
      </div></section>

      {/* ===== 7. How the evening runs ===== */}
      <section className="sec" id="evening" style={{ paddingTop: 0 }}><div className="wrap eve">
        <div className="eve-head rv"><h2 className="h2">How the evening runs</h2></div>
        <ol className="eve2 rv d1">
          {EVENING.map(([t, h, p], i) => <li key={t} className={i === 3 ? 'key' : ''}><time>{t}</time><i /><div><h3>{h}</h3><p>{p}</p></div></li>)}
        </ol>
      </div></section>

      {/* ===== 8. More dates ===== */}
      {others.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
          <div className="sec-head rv"><h2 className="h2">More {S.short.toLowerCase()} dinners</h2></div>
          <div className="nx">
            {others.map((o) => <div key={o.slug} className="nx-row"><b>{o.city}</b><span className="nx-d">{o.day} {o.month.slice(0, 3)}</span><span className="nx-w">With {o.fund.name}</span><a className="nx-go" href={o.url}>View</a></div>)}
          </div>
        </div></section>
      )}

      <section className="sec" id="faq" style={{ paddingTop: 0 }}><div className="wrap fq">
        <div className="fq-l rv">
          <h2 className="h2">FAQ</h2>
          <a className="fq-mail" href="mailto:concierge@legends.app">concierge@legends.app</a>
          <button type="button" className="fq-copy" data-copy="concierge@legends.app">Copy email</button>
        </div>
        <div className="fq-list rv d1">{QA.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
      </div></section>

      {/* ===== 9. Apply again ===== */}
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="close3 rv">
          <div><h2>The strong never walk<br />their journey alone.</h2><p>Up to 10 seats. {e.city}, {e.day} {e.month}. Every one confirmed on a call.</p></div>
          <a className="btn gold big" href="#apply">Apply for a seat <Arr /></a>
        </div>
      </div></section>
      </div>
      <Footer />
    </>
  );
}
