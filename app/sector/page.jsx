import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { EventCard, PastList } from '@/components/Cards';
import { sectorUpcoming, SECTOR_PAST } from '@/data/sector';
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
        <div className="past-h rv" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}><h3>Upcoming</h3></div>
        <div className="ev-grid ev-all">
          {events.map((e, i) => <div key={e.slug} className={'rv d' + (i % 4)}><EventCard e={{ ...e, sub: `${e.sector.name} · with ${e.fund.name}` }} /></div>)}
        </div>
        <div className="past-h rv"><h3>Past events</h3></div>
        <PastList items={SECTOR_PAST} kind="Invest Sector" />
      </div></section>
      <Footer />
    </>
  );
}
