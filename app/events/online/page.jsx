import Header from '@/components/Header';
import '../../online.css';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { PastList } from '@/components/Cards';
import { ONLINE_PAST } from '@/data/online';

const LEAD = 'Live interviews with investors. In every episode one investor walks through how they decide: what they check before they invest, what gets them to a yes and the deals behind it. Then open Q&A with Legends members.';

export const metadata = { title: 'InvestHack - Legends', description: LEAD };


export default function InvestHack() {
  return (
    <>
      <Header />
      <PageHero crumbs={[['InvestHack']]} word="INVESTHACK · INVESTOR INTERVIEWS ·" title={<>Invest<em>Hack</em></>} lead={LEAD} />
      <section className="sec ev-sec" data-track="online" id="investhack" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="past-h rv" style={{ marginTop: 0 }}><h3>Past interviews</h3><span>{ONLINE_PAST.length} interviews</span></div>
        <PastList items={ONLINE_PAST} paged={10} />
      </div></section>
      <Footer />
    </>
  );
}
