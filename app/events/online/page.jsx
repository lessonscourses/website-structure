import Header from '@/components/Header';
import '../../online.css';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';
import { PastList } from '@/components/Cards';
import { ONLINE_PAST } from '@/data/online';

const LEAD = 'Live interviews with investors: how they decide, what gets them to a yes and the deals behind it.';

export const metadata = { title: 'InvestHack - Legends', description: LEAD };


export default function InvestHack() {
  return (
    <>
      <Header />
      <PageHero crumbs={[['InvestHack']]} word="INVESTHACK · INVESTOR INTERVIEWS ·" title={<>Invest<em>Hack</em></>} lead={LEAD} />
      <section className="sec ev-sec" data-track="online" id="investhack" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="past-h ih-h rv"><h3>Investor interviews</h3><span>{ONLINE_PAST.length} interviews</span></div>
        <PastList items={ONLINE_PAST} paged={10} />
      </div></section>
      <Footer />
    </>
  );
}
