// Seating plan of a flagship evening, seen from above: ten round tables of ten chairs in a staggered
// vertical figure (2-3-2-3, widest row at the bottom), each table seated by mandate. Chairs light up gold one by one (CSS in app/conferences-x.css .fp).
// tone: 'dark' | 'light'.
const TABLES = ['Family offices', 'Venture capital', 'Private investors', 'Private equity', 'Family offices', 'Angels', 'Allocators & LPs', 'Venture capital', 'Corporates', 'Private credit'];
const f = (n) => Math.round(n * 100) / 100;
const CHAIRS = Array.from({ length: 10 }, (_, s) => {
  const a = -90 + s * 36;
  const r = (a * Math.PI) / 180;
  return { x: f(53 * Math.cos(r)), y: f(53 * Math.sin(r)), px: f(26 * Math.cos(r)), py: f(26 * Math.sin(r)), rot: a + 90 };
});

// rows of 3 and 2, every table turned a little so the figure feels alive
const ROWS = [[215, 425], [110, 320, 530], [215, 425], [110, 320, 530]];
const POS = ROWS.flatMap((xs, r) => xs.map((x) => ({ x, y: 80 + r * 176 })));

export default function FloorPlan({ tone = 'dark' }) {
  return (
    <figure className={'fp rv ' + tone} aria-label="Seating plan: ten tables of ten investors">
      <svg viewBox="0 0 640 720">
        <defs>
          <radialGradient id="fp-glow"><stop offset="0" stopColor="#f6d68c" stopOpacity=".8" /><stop offset="1" stopColor="#f6d68c" stopOpacity="0" /></radialGradient>
        </defs>
        {POS.map((p, t) => (
          <g key={t} className="fp-t" style={{ '--t': t }}>
            <g transform={`translate(${p.x} ${p.y}) rotate(${(t * 13) % 36})`}>
              <circle className="fp-sh" cy="5" r="37" />
              <circle className="fp-tb" r="36" />
              <circle className="fp-glow" r="20" fill="url(#fp-glow)" />
              {CHAIRS.map((c, s) => (
                <g key={s} style={{ '--i': t * 10 + s }}>
                  <circle className="fp-plate" cx={c.px} cy={c.py} r="5" />
                  <g className="fp-ch" transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`}>
                    <rect className="fp-seat" x="-10" y="-7" width="20" height="14" rx="6" />
                    <rect className="fp-back" x="-8" y="-10.5" width="16" height="4" rx="2" />
                  </g>
                </g>
              ))}
            </g>
            <text className="fp-n" x={p.x} y={p.y + 5} textAnchor="middle">{String(t + 1).padStart(2, '0')}</text>
            <text className="fp-l" x={p.x} y={p.y + 86} textAnchor="middle">{TABLES[t]}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
