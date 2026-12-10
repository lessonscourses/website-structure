import Crumbs from '@/components/Crumbs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloorPlan from '@/components/conf/FloorPlan';
import InviteForm from '@/components/conf/InviteForm';
import DinnerLoop from '@/components/conf/DinnerLoop';
import Partner from '@/components/conf/Partner';
import { TEAM_ICONS } from '@/components/conf/TeamIcons';
import {
  FLAGSHIP as F, HERO_VIDEO, FORMAT, ACTS, KINDS, JOURNEY, PAST, PAST_SPEAKERS, NETWORK, RECENT_DINNERS, FAQ,
  TEAM, DISCLAIMER,
} from '@/data/conferences';
import '../../conferences-x.css';

// Miami flagship, version B "Night": dark and cinematic. The evening as five acts you swipe through,
// speakers as a moving strip, the seating as a floor plan. Content: data/conferences.js.
export const metadata = { title: 'Legends Flagship Miami 2027 (B) - Conferences', description: 'One night in Miami for 100 investors. Invitation only.' };

const Arr = ({ c = 'arr' }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// a session line says its kind and length once; food and networking titles already say what they are
const kindLine = (k, m) => (k === 'food' || k === 'net' ? null : `${KINDS[k]} · ${m} min${k === 'panel' ? ' + Q&A' : ''}`);
const text = (p) => p.replace(/^\d+ min( plus Q&A)?\. /, '');

export default function MiamiNight() {
  const strip = [...PAST_SPEAKERS, ...PAST_SPEAKERS];
  return (
    <>
      <Header dark cta={{ href: '#apply', label: 'Request an invitation' }} />
      <main className="nb">
        {/* ===== Hero: film + the city as a wordmark ===== */}
        <section className="nb-hero">
          <div className="nb-bg" aria-hidden="true"><video autoPlay muted loop playsInline preload="auto" poster={F.hero}><source src={HERO_VIDEO} type="video/mp4" /></video><i /></div>
          <div className="wrap cb-wrap"><Crumbs dark items={[['Conferences', '/conferences'], ['Miami']]} /></div>
          <div className="wrap nb-hero-in">
            <p className="nb-when rv">Legends Flagship<i />{F.when}<i />By invitation</p>
            <h1 className="nb-word rv d1" aria-label="Miami">MIAMI</h1>
            <p className="nb-lead rv d2">One night. Up to one hundred investors from our Legends10 dinners, together for the first time.</p>
            <div className="nb-cta rv d3"><a className="btn gold big" href="#apply">Request an invitation <Arr /></a><a className="nb-link" href="#format">See the format <Arr c="" /></a></div>
            <p className="nb-note rv d3">{F.note}</p>
          </div>
          <ul className="wrap nb-figs">
            {[['100', 'investors'], ['10', 'speakers'], ['6', 'portfolio showcases'], ['4-10', 'pm']].map(([n, t], i) => <li key={t} className={'rv d' + i}><b>{n}</b>{t}</li>)}
          </ul>
        </section>

        {/* ===== The format: five numbers ===== */}
        <section className="nb-sec" id="format"><div className="wrap">
          <div className="nb-head"><div><h2 className="nb-h2 rv d1">The format<br /><span>Five numbers, the whole evening</span></h2></div></div>
          <p className="nb-p nb-p-w rv">{F.lead}</p>
          <ol className="nb-fmt">
            {FORMAT.map(([n, h, p], i) => <li key={h} className={'rv d' + (i % 4)}><b>{n}</b><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </div></section>

        {/* ===== The night: five acts, swipe ===== */}
        <section className="nb-sec" id="night"><div className="wrap">
          <div className="nb-head">
            <div><h2 className="nb-h2 rv d1">Five acts<br /><span>Swipe through the evening</span></h2></div>
            <div className="nb-arrows rv"><button type="button" data-carousel-step="-1" aria-label="Previous">←</button><button type="button" data-carousel-step="1" aria-label="Next">→</button></div>
          </div>
          <div className="nb-acts" data-carousel>
            {ACTS.map((a, n) => (
              <article key={a.title} className={'nb-act' + (a.items.some((x) => x[2] === 'showcase') ? ' deal' : '')}>
                <span className="nb-act-n">0{n + 1}</span>
                <p className="nb-act-t">{a.from} - {a.to}</p>
                <h3>{a.title}</h3>
                <ul>
                  {a.items.map(([t, m, k, h, d]) => <li key={t} className={'k-' + k}><time>{t.replace(' pm', '')}</time><span>{h}{kindLine(k, m) && <em>{kindLine(k, m)}</em>}{d && <small>{text(d)}</small>}</span></li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="cf-track nb-track"><i data-carousel-bar /></div>
          <p className="nb-fine rv">Preliminary schedule, subject to final confirmation. Final topics are curated directly with our speakers.</p>
        </div></section>

        {/* ===== Tables: floor plan ===== */}
        <section className="nb-sec" id="tables"><div className="wrap nb-room">
          <div>
            <h2 className="nb-h2 rv d1">Ten tables<br /><span>Seated by mandate, not by chance</span></h2>
            <p className="nb-p rv d2">We place guests by what they invest in, so the person next to you is someone worth meeting. The stage is the reason to come; the tables are the reason it pays off.</p>
            <p className="nb-p rv d2">{FORMAT[0][2]}</p>
            <ul className="nb-oc rv d3">{JOURNEY.map(([h, p]) => <li key={h}><b>{h}</b>{p}</li>)}</ul>
          </div>
          <FloorPlan tone="dark" />
        </div></section>

        {/* ===== Speakers: a moving strip ===== */}
        <section className="nb-sec nb-spk-sec" id="speakers">
          <div className="wrap nb-head"><div><h2 className="nb-h2 rv d1">Speakers and guests in Dubai<br /><span>Miami lineup announced 30 December</span></h2></div></div>
          <div className="nb-strip" aria-label="Speakers at Future Builders by Legends, Dubai">
            <ul>{strip.map((s, i) => <li key={i} aria-hidden={i >= PAST_SPEAKERS.length}><figure><img src={s.img} alt={s.name} loading="lazy" /><figcaption>Future Builders by Legends, Dubai 2025</figcaption></figure><b>{s.name}</b><span>{s.role}</span></li>)}</ul>
          </div>
        </section>

        {/* ===== Speaker partnership ===== */}
        <section className="nb-sec" id="speak"><div className="wrap"><Partner tone="dark" /></div></section>

        {/* ===== Proof: Dubai in numbers + photos ===== */}
        <section className="nb-sec" id="previous"><div className="wrap">
          <div className="nb-proof">
            <div className="nb-proof-ph rv"><img src={PAST.gallery[0].img} alt="Panel discussion, Future Builders by Legends" /><span className="nb-ph-date">Dubai<em>November 2025</em></span></div>
            <div className="nb-proof-tx">
              <h2 className="nb-h2 rv d1">We have done this before</h2>
              <h3 className="nb-pname rv d1">{PAST.name} · {PAST.where}</h3>
              <p className="nb-p rv d2">{PAST.text}</p>
              <ul className="nb-pstats rv d3">{PAST.stats.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>
              <p className="nb-fine rv">{PAST.note}</p>
            </div>
          </div>
          <div className="nb-thumbs rv">{[4, 3, 8].map((i) => <img key={i} src={PAST.gallery[i].img} alt={PAST.gallery[i].caption} loading="lazy" />)}</div>
          <div className="nb-team rv">
            <h3>The team behind the evening<span>A dedicated team handles every detail, so you can focus entirely on your session and conversations.</span></h3>
            <div className="nb-crew">
              <figure className="nb-founder"><img src="/brand/yanis.webp" alt="Yanis Chkhatval, founder of Legends" loading="lazy" /><figcaption><b>Yanis Chkhatval</b><em>{TEAM[0][0]}</em><p>{TEAM[0][1]}</p></figcaption></figure>
              <ul>{TEAM.slice(1).map(([h, p], i) => <li key={h}><span className="nb-ico">{TEAM_ICONS[i]}</span><b>{h}</b>{p}</li>)}</ul>
            </div>
          </div>
        </div></section>

        {/* ===== Network ===== */}
        <section className="nb-sec nb-net"><div className="wrap">
          <ul className="nb-netfigs">{NETWORK.stats.map(([n, t], i) => <li key={t} className={'rv d' + i}><b>{n}</b>{t}</li>)}</ul>
          <div className="nb-mix rv">{NETWORK.mix.map(([h, v], i) => <span key={h} style={{ flex: v, '--o': 1 - i * 0.13 }}><b>{v}%</b>{h}</span>)}</div>
          <p className="nb-netline rv">Top sectors: {NETWORK.sectors} Flagships next in {NETWORK.flagships.slice(1).join(', ')}.</p>
        </div>
        <DinnerLoop items={RECENT_DINNERS} head={<h2 className="nb-h2">Legends10 dinners<br /><span>Where most of our guests first met</span></h2>} />
        </section>

        {/* ===== Apply ===== */}
        <section className="nb-sec" id="apply"><div className="wrap nb-apply">
          <div className="nb-apply-tx">
            <h2 className="nb-h2 rv d1">100 seats<br /><span>Each one confirmed personally</span></h2>
            <ol className="nb-steps rv d2"><li><b>01</b>Request</li><li><b>02</b>Short call</li><li><b>03</b>Seat confirmed</li><li><b>04</b>Date & venue shared</li></ol>
          </div>
          <div className="nb-form rv d1"><InviteForm event="flagship-miami-2027-b" roles={['Attend', 'Speak', 'Showcase a company']} /></div>
        </div></section>

        {/* ===== FAQ ===== */}
        <section className="nb-sec" id="faq"><div className="wrap nb-faq">
          <h2 className="nb-h2 rv">Questions</h2>
          <div className="rv d1">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
        </div></section>

        <section className="nb-sec nb-close"><div className="wrap">
          <p className="nb-word sm rv" aria-hidden="true">MIAMI</p>
          <h2 className="nb-h2 rv d1">February 2027, Miami</h2>
          <p className="nb-p nb-close-p rv d1">Preliminary. The exact date and the venue are being finalized and will be confirmed, together with the full speaker lineup, by 30 December 2026. 4:00 pm to 10:00 pm. Up to 100 investors, 10 speakers, 2 keynotes, 2 panel discussions, portfolio showcases, food, drinks and open networking.</p>
          <a className="btn gold big rv d2" href="#apply">Request an invitation <Arr /></a>
          <p className="nb-legal">{DISCLAIMER}</p>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
