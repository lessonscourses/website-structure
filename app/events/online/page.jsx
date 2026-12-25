import Header from '@/components/Header';
import '../../online.css';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { PastList, NoEvents, SessionCard } from '@/components/Cards';
import { ONLINE_NEXT, ONLINE_PAST } from '@/data/online';

const LEAD = 'Live interviews with investors. In every episode one investor walks through how they decide: what they check before they invest, what gets them to a yes and the deals behind it. Then open Q&A with Legends members.';

export const metadata = { title: 'InvestHack - Legends', description: LEAD };


export default function InvestHack() {
  const next = new Date(ONLINE_NEXT.iso + 'T23:59:59Z') >= new Date();
  return (
    <>
      <Header />
      <PageHero crumbs={[['InvestHack']]} word="INVESTHACK · INVESTOR INTERVIEWS ·" title={<>Invest<em>Hack</em></>} lead={LEAD} />
      <section className="sec ev-sec" data-track="online" id="investhack" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="past-h rv"><h3>Upcoming</h3></div>
        {next ? <div className="ev-grid ev-all"><div className="rv"><SessionCard s={ONLINE_NEXT} img={ONLINE_PAST[0].img} /></div></div> : <NoEvents what="interviews" />}
        <div className="past-h rv"><h3>Past interviews</h3><span>{ONLINE_PAST.length} interviews</span></div>
        <PastList items={ONLINE_PAST} paged={10} />
      </div></section>
      <Footer />
    </>
  );
}
