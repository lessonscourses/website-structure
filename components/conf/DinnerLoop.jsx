// Recent Legends10 dinners: a strip you scroll by hand or with the arrows (lib/site.js [data-carousel]).
// Heading row with arrows on the right, "All dinners" link under the strip. Styles: ./dinner-loop.css.
import './dinner-loop.css';

const Arr = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function DinnerLoop({ items, head, tone = 'dark', all = '/events' }) {
  return (
    <div className={'dl ' + tone}>
      <div className="wrap dl-head rv">
        <div>{head}</div>
        <div className="dl-arrows">
          <button type="button" data-carousel-step="-1" aria-label="Previous dinners">←</button>
          <button type="button" data-carousel-step="1" aria-label="Next dinners">→</button>
        </div>
      </div>
      <ul data-carousel aria-label="Recent Legends10 dinners">
        {items.map((d, i) => (
          <li key={i}>
            <a href={d.url} target="_blank" rel="noopener">
              <img src={d.img} alt={`Legends10 dinner, ${d.city}`} />
              <span><b>{d.city}</b><em>{d.date}</em></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wrap dl-foot"><a href={all}>All dinners <Arr /></a></div>
    </div>
  );
}
