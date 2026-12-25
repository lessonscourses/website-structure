import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { EventCard } from '@/components/Cards';
import { sectorUpcoming, SPACE, MARS_FUND } from '@/data/sector';
import '../sector.css';

const LEAD = 'Private dinners for up to 10 investors around one sector, with a special guest who is the expert at the table. Networking first, then an expert view you will not get from a report.';
export const metadata = { title: 'Invest Sector - Legends', description: LEAD };

export default function Sector() {
  const events = sectorUpcoming();
  return (
    <>
      <Header />
      <PageHero crumbs={[['Invest Sector']]} word="SPACE ECONOMY · NEW YORK · BOSTON ·" title={<>Invest <em>Sector</em></>} lead={LEAD} />
      <section className="sec ev-sec" id="dinners" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-head rv">
          <h2 className="h2">{SPACE.title}</h2>
          <p className="lead">{SPACE.lead} With {MARS_FUND.name} as special guest.</p>
        </div>
        <div className="ev-grid ev-all">
          {events.map((e, i) => <div key={e.slug} className={'rv d' + (i % 4)}><EventCard e={{ ...e, sub: `${e.sector.name} · with ${e.fund.name}` }} /></div>)}
        </div>
        <ul className="sx-how rv">
          <li><b>01</b><span><strong>One sector</strong>Every dinner is built around one topic, so the right investors are at the table.</span></li>
          <li><b>02</b><span><strong>A special guest</strong>An expert in the sector leads the conversation. No stage, no pitch.</span></li>
          <li><b>03</b><span><strong>Up to 10 investors</strong>Every guest is reviewed personally. Dinner is on us.</span></li>
        </ul>
      </div></section>
      <Footer />
    </>
  );
}
