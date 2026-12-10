import Crumbs from '@/components/Crumbs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeatTable from '@/components/SeatTable';
import InviteForm from '@/components/conf/InviteForm';
import DinnerLoop from '@/components/conf/DinnerLoop';
import Partner from '@/components/conf/Partner';
import {
  FLAGSHIP as F, HERO_VIDEO, FORMAT, JOURNEY, ACTS, KINDS, TEAM,
  PAST, PAST_SPEAKERS, NETWORK, RECENT_DINNERS, FAQ, DISCLAIMER,
} from '@/data/conferences';
import '../../conferences.css';

// Miami flagship, version A: built on the Legends10 dinner-page blocks (video hero, fact strip,
// outcomes band, tables + form) so it reads as the same site. Content: data/conferences.js.
export const metadata = {
  title: 'Legends Flagship Miami 2027 - Conferences',
  description: 'An invite-only evening for up to 100 active investors in Miami, February 2027. Keynotes, panel discussions, portfolio showcases and open networking.',
};

const Arr = ({ c = 'arr' }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const actMeta = (a) => {
  const m = a.items.reduce((s, x) => s + x[1], 0);
  return a.items.length > 1 ? `${a.items.length} sessions · ${m} min` : `1 session · ${m} min`;
};
// a session line says its kind and length once; food and networking titles already say what they are
const kindLine = (k, m) => (k === 'food' || k === 'net' ? null : `${KINDS[k]} · ${m} min${k === 'panel' ? ' + Q&A' : ''}`);
const text = (p) => p.replace(/^\d+ min( plus Q&A)?\. /, '');
// line icons for the team roles: production, moderators, media, guest relations
const ICONS = [
  <svg key="p" viewBox="0 0 24 24"><path d="M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" /><path d="m4 8 2.5-4h3L7 8m4.5 0L14 4h3l-2.5 4" /></svg>,
  <svg key="m" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" /></svg>,
  <svg key="c" viewBox="0 0 24 24"><path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>,
  <svg key="g" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="m9.5 12 1.8 1.8 3.4-3.6M11 18.5h2" /></svg>,
];
const GALLERY = [0, 3, 4, 2, 8].map((i) => PAST.gallery[i]);

export default function MiamiA() {
  return (
    <>
      <Header dark cta={{ href: '#apply', label: 'Request an invitation' }} />

      <div className="evp cf">
        {/* ===== Hero: the highlights film on black ===== */}
        <section className="eh">
          <div className="wrap cb-wrap"><Crumbs dark items={[['Conferences', '/conferences'], ['Miami']]} /></div>
          <div className="eh-bg" aria-hidden="true">
            <video autoPlay muted loop playsInline preload="auto" poster={F.hero}><source src={HERO_VIDEO} type="video/mp4" /></video>
            <i className="eh-shade" />
          </div>
          <div className="eh-city" data-drift aria-hidden="true">{Array.from({ length: 6 }, () => 'MIAMI').join(' · ')} ·</div>
          <div className="wrap eh-in">
            <p className="cf-when rv"><b>Miami</b><i />{F.when}<i />Investors only</p>
            <h1 className="eh-h rv d1"><b>Legends Flagship Miami.</b><br /><span>An exclusive investor evening.</span></h1>
            <p className="eh-lead rv d2">{F.lead}</p>
            <a className="btn gold big rv d3" href="#apply">Request an invitation <Arr /></a>
            <p className="eh-note rv d3">{F.note}</p>
          </div>
        </section>
        <div className="tk2"><div className="wrap"><dl>
          <div><dt>Date</dt><dd>{F.when}, preliminary</dd></div>
          <div><dt>Time</dt><dd>4:00 pm - 10:00 pm</dd></div>
          <div><dt>Venue</dt><dd>Miami, disclosed on confirmation</dd></div>
          <div><dt>Guests</dt><dd>Up to 100 investors</dd></div>
        </dl></div></div>

        {/* ===== The format: 5 things that define the evening ===== */}
        <section className="sec" id="format"><div className="wrap">
          <div className="why">
            <div className="why-pics rv"><img src="/conferences/panel.jpg" alt="Panel, Future Builders by Legends, Dubai" /><img src="/conferences/networking.jpg" alt="Networking, Future Builders by Legends, Dubai" /></div>
            <div className="why-tx">
              <h2 className="h2 cf-h2s rv d1">The format.<span>5 things that define the evening.</span></h2>
              <p className="lead rv d2">Future Builders by Legends, Dubai, November 2025, is the format we bring to Miami: a stage program, portfolio showcases and open networking, for investors only.</p>
            </div>
          </div>
          <ol className="cf-fc">
            {FORMAT.map(([n, h, p], i) => (
              <li key={h} className="rv" style={{ transitionDelay: i * 0.09 + 's' }}>
                <div className="cf-fc-c" tabIndex={0}>
                  <b>{n}</b>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div></section>

        {/* ===== Who it is for ===== */}
        <section className="sec" id="guests" style={{ paddingTop: 0 }}><div className="wrap">
          <div className="cf-who rv">
            <div>
              <h2 className="h2">Every seat is reviewed.</h2>
              <p className="lead">Guests are curated through Legends10 dinners and vetted directly by the founders, so everyone at the evening is there to invest, not to sell.</p>
            </div>
          </div>
          <ul className="cf-journey">{JOURNEY.map(([h, p], i) => <li key={h} className={'rv d' + i}><h3>{h}</h3><p>{p}</p></li>)}</ul>
        </div></section>

        {/* ===== Agenda ===== */}
        <section className="sec" id="agenda"><div className="wrap">
          <div className="sec-head rv"><h2 className="h2">Evening agenda</h2><p className="lead">Preliminary schedule, subject to final confirmation. Final topics are curated directly with our speakers. Tap a session for details.</p></div>
          <ol className="cf-ag">
            {ACTS.map((a, n) => (
              <li key={a.title} className="cf-ag-act">
                <header className="rv">
                  <span className="cf-ag-n">0{n + 1}</span>
                  <div><b>{a.from} - {a.to}</b><h3>{a.title}</h3><small>{actMeta(a)}</small></div>
                </header>
                <div className="cf-ag-list">
                  {a.items.map(([t, m, k, h, p]) => (
                    <details key={t} className={'cf-ag-i rv k-' + k}>
                      <summary>
                        <time>{t}</time>
                        <span className="cf-ag-b">{kindLine(k, m) && <em>{kindLine(k, m)}</em>}<h4>{h}</h4></span>
                        <i className="cf-plus" aria-hidden="true" />
                      </summary>
                      <p>{text(p)}</p>
                    </details>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div></section>

        {/* ===== Previous event + the team ===== */}
        <section className="sec cf-prev" id="previous"><div className="wrap">
          <div className="cf-prev-h">
            <div className="sec-head rv" style={{ marginBottom: 0 }}>
              <h2 className="h2 cf-h2s">How it went last time.<span>{PAST.name} · {PAST.where}</span></h2>
              <p className="lead">{PAST.text}</p>
            </div>
            <ul className="cf-pstats rv d1">{PAST.stats.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>
          </div>
          <div className="cf-mosaic">{GALLERY.map((g, i) => <figure key={g.img} className={'rv d' + (i % 4)}><img src={g.img} alt={g.caption} loading="lazy" />{i === 0 && <span className="cf-ph-date">Dubai<em>November 2025</em></span>}</figure>)}</div>
          <p className="cf-pnote rv">{PAST.note}</p>
          <div className="cf-crew">
            <div className="cf-crew-h rv">
              <h3>The team behind the evening.</h3>
              <p>A dedicated team handles every detail, so you can focus entirely on your session and conversations.</p>
            </div>
            <div className="cf-crew-grid">
              <figure className="cf-founder rv">
                <figcaption><span>{TEAM[0][0]}</span><b>Yanis Chkhatval</b><p>{TEAM[0][1]}</p></figcaption>
                <img src="/brand/yanis.webp" alt="Yanis Chkhatval, founder of Legends" loading="lazy" />
              </figure>
              <ul className="cf-roles">
                {TEAM.slice(1).map(([h, p], i) => (
                  <li key={h} className="rv" style={{ transitionDelay: i * 0.08 + 's' }}>
                    <span className="cf-ico" aria-hidden="true">{ICONS[i]}</span>
                    <b>{h}</b><p>{p}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div></section>

        {/* ===== Speakers ===== */}
        <section className="sec" id="speakers"><div className="wrap">
          <div className="sec-head rv"><h2 className="h2">Speakers and guests in Dubai</h2><p className="lead">Future Builders by Legends, 2025. The full Miami lineup is confirmed by 30 December 2026.</p></div>
          <ul className="cf-spk">
            {PAST_SPEAKERS.map((s, i) => (
              <li key={s.name} className={'rv d' + (i % 5)}>
                <span className="cf-spk-ph"><img src={s.img} alt={s.name} loading="lazy" /></span>
                <b>{s.name}</b><span>{s.role}</span>
              </li>
            ))}
          </ul>
        </div></section>

        {/* ===== Speaker partnership ===== */}
        <section className="sec" id="stage" style={{ paddingTop: 0 }}><div className="wrap">
          <Partner tone="light" />
        </div></section>

        {/* ===== Apply ===== */}
        <section className="sec" id="apply" style={{ paddingTop: 0 }}><div className="wrap inv2">
          <div className="inv-card rv">
            <h2>100 seats, each one personally confirmed</h2>
            <p>The goal is not to fill the seats. It is to make every one of them worth taking.</p>
            <div className="cf-tables" aria-hidden="true">{[0, 1, 2, 3].map((t) => <div key={t} style={{ '--t': t }}><SeatTable /></div>)}</div>
            <figure className="inv-q">
              <blockquote>“Every deal I regret started with the wrong introduction. Every deal I’m proud of started with the right one.”</blockquote>
              <figcaption><img src="/brand/yanis.webp" alt="Yanis Chkhatval" /><span><b>Yanis Chkhatval</b>Private investor and entrepreneur, founder of Legends</span></figcaption>
            </figure>
          </div>
          <div className="inv-form rv d1">
            <InviteForm event={'flagship-' + F.slug} />
            <ol className="af-steps"><li><b>01</b>Apply</li><li><b>02</b>Review</li><li><b>03</b>Seat confirmed</li><li><b>04</b>Venue shared</li></ol>
          </div>
        </div></section>

        {/* ===== What Legends is ===== */}
        <section className="cf-net"><div className="wrap">
          <div className="cf-net-h">
            <h2 className="h2 rv">A private investors network.</h2>
            <p className="lead rv d1">Investors only, by approval. Investors meet in person, city by city, at Legends10 dinners for 10. The Miami flagship brings up to 100 of them together for the first time.</p>
          </div>
          <ul className="cf-big rv">{NETWORK.stats.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>
          <div className="cf-mix rv">
            <div className="cf-stack">{NETWORK.mix.map(([t, v], i) => <i key={t} className={'m' + i} style={{ flex: v }} title={`${t} ${v}%`} />)}</div>
            <ul>{NETWORK.mix.map(([t, v], i) => <li key={t}><i className={'m' + i} /><b>{v}%</b>{t}</li>)}</ul>
          </div>
          <div className="cf-chips rv"><span>Top sectors</span>{NETWORK.sectors.replace(/\.$/, '').split(', ').map((x) => <em key={x}>{x}</em>)}</div>
          <div className="cf-chips rv"><span>Flagships planned</span>{NETWORK.flagships.map((c, i) => <em key={c} className={i === 0 ? 'on' : ''}>{c}</em>)}</div>
        </div>
        <DinnerLoop items={RECENT_DINNERS} head={<h3 className="cf-l10-t">Legends10 dinners</h3>} /></section>

        {/* ===== FAQ ===== */}
        <section className="sec" id="faq"><div className="wrap fq">
          <div className="fq-l rv">
            <h2 className="h2">FAQ</h2>
            <a className="fq-mail" href="mailto:concierge@legends.app">concierge@legends.app</a>
            <button type="button" className="fq-copy" data-copy="concierge@legends.app">Copy email</button>
          </div>
          <div className="fq-list rv d1">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
        </div></section>

        {/* ===== Closing ===== */}
        <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
          <div className="close3 rv">
            <div><h2>February 2027, Miami.</h2><p>Preliminary. The exact date and the venue are being finalized and will be confirmed, together with the full speaker lineup, by 30 December 2026. 4:00 pm to 10:00 pm. Up to 100 investors, 10 speakers, 2 keynotes, 2 panel discussions, portfolio showcases, food, drinks and open networking.</p></div>
            <a className="btn gold big" href="#apply">Request an invitation <Arr /></a>
          </div>
          <p className="cf-legal">{DISCLAIMER}</p>
        </div></section>
      </div>
      <Footer />
    </>
  );
}
