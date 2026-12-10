// Speaker partnership: what a speaker gets and what they bring. Open layout, no cards.
// tone: 'light' (version A) | 'dark' (version B). Styles: ./partner.css.
import { PARTNER_INTRO, SPEAKER_GETS, SPEAKER_BRINGS } from '@/data/conferences';
import './partner.css';

const Arr = () => <svg className="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function Partner({ tone = 'light', title = 'Speaker partnership.', sub = 'What you get and what you bring.' }) {
  const col = (h, list) => (
    <div className="pt-col rv">
      <h3>{h}</h3>
      <ol>{list.map(([b, p], i) => <li key={b}><i>{String(i + 1).padStart(2, '0')}</i><div><b>{b}</b><p>{p}</p></div></li>)}</ol>
    </div>
  );
  return (
    <div className={'pt ' + tone}>
      <div className="pt-head rv">
        <h2>{title}<span>{sub}</span></h2>
        <div><p>{PARTNER_INTRO}</p><a className="btn gold big" href="#apply">Apply to speak <Arr /></a></div>
      </div>
      <div className="pt-cols">{col('What you get', SPEAKER_GETS)}{col('What you bring', SPEAKER_BRINGS)}</div>
    </div>
  );
}
