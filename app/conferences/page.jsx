import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { PastList } from '@/components/Cards';
import { FLAGSHIP as F, MIAMI_VERSIONS, PLANNED, PAST } from '@/data/conferences';
import '../conferences.css';

// Conferences hub: Legends flagship evenings (up to 100 investors), laid out like the Legends10 page.
export const metadata = { title: 'Conferences - Legends', description: 'Legends flagship evenings: up to 100 investors, keynotes, panels and portfolio showcases. Invitation only.' };

const Arr = ({ c = 'arr' }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function ConferencesHub() {
  return (
    <>
      <Header />
      <PageHero crumbs={[['Conferences']]} word="MIAMI · NEW YORK · LOS ANGELES · LONDON · MONACO ·" title={<>Legends<em>Flagship</em></>} lead="Up to 100 investors. One evening. Keynotes, panels and portfolio showcases, then open networking with investors at your level." />

      <section className="sec ev-sec" id="upcoming" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-head rv">
          <h2 className="h2">Upcoming</h2>
          <p className="lead">The investors we meet city by city at Legends10 dinners, together for one evening. Every seat is confirmed personally.</p>
        </div>

        <a className="cfh-feat rv" href="/conferences/miami">
          <span className="cfh-img"><img src={F.hero} alt="Future Builders by Legends, the format we bring to Miami" /></span>
          <span className="cfh-tx">
            <span className="cfh-when">{F.when} (TBC) · 4-10 pm</span>
            <h3>Miami</h3>
            <span className="cfh-sub">The first Legends Flagship</span>
            <p>An invite-only evening for up to 100 active investors. 10 speakers, 2 keynotes, 2 panels and 6 portfolio showcases.</p>
            <ul className="ev-meta"><li>100 investors</li><li>10 speakers</li><li>By invitation</li></ul>
            <span className="btn gold big">View the conference <Arr /></span>
          </span>
        </a>

        <div className="cfh-ver rv">
          <div><b>Page drafts for Miami</b><span>Pick the one to keep.</span></div>
          <ul>
            {MIAMI_VERSIONS.map(([k, href, name, text]) => (
              <li key={k}><a href={href}><i>{k}</i><span><b>{name}</b>{text}</span><Arr /></a></li>
            ))}
          </ul>
        </div>

        <div className="past-h rv"><h3>Planned flagships</h3><span>Dates announced in 2027</span></div>
        <div className="cfh-planned">
          {PLANNED.map((p, i) => (
            <div key={p.city} className={'cfh-pl rv d' + (i % 4)}>
              <span className="cfh-pl-img"><img src={p.img} alt="" loading="lazy" /></span>
              <b>{p.city}</b><span>Legends Flagship · {p.when}</span>
            </div>
          ))}
        </div>

        <div className="past-h rv"><h3>Past conferences</h3><span>1 event</span></div>
        <PastList kind="In person" items={[{ url: '/conferences/miami#previous', img: PAST.gallery[0].img, title: PAST.name, speaker: 'Dubai', role: ' · 70 industry leaders, 10 speakers', date: 'Wed, 26 Nov 2025', label: 'Conference' }]} />
      </div></section>

      <Footer />
    </>
  );
}
