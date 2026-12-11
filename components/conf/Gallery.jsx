'use client';
// Photo mosaic with a built-in lightbox: click any photo to open it full screen,
// then browse with the arrows, the keyboard (← → Esc) or a swipe. Styles: ./gallery.css.
import { useCallback, useEffect, useRef, useState } from 'react';
import './gallery.css';

export default function Gallery({ items, show = 5, className = '' }) {
  const [at, setAt] = useState(-1);
  const touch = useRef(0);
  const n = items.length;
  const go = useCallback((d) => setAt((i) => (i + d + n) % n), [n]);
  const close = useCallback(() => setAt(-1), []);

  useEffect(() => {
    if (at < 0) return undefined;
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', key);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); };
  }, [at, go, close]);

  const more = n - show;
  return (
    <>
      <div className={'pg ' + className}>
        {items.slice(0, show).map((g, i) => (
          <button type="button" key={g.img} className={'pg-i rv d' + (i % 4)} onClick={() => setAt(i)} aria-label={`Open photo ${i + 1} of ${n}`}>
            <img src={g.img} alt={g.caption} loading="lazy" />
            {i === show - 1 && more > 0 && <span className="pg-more">+{more}</span>}
          </button>
        ))}
      </div>
      {at >= 0 && (
        <div className="pg-lb" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
          <img key={at} src={items[at].img} alt={items[at].caption} />
          <button type="button" className="pg-x" onClick={close} aria-label="Close">×</button>
          <button type="button" className="pg-nav prev" onClick={() => go(-1)} aria-label="Previous photo">←</button>
          <button type="button" className="pg-nav next" onClick={() => go(1)} aria-label="Next photo">→</button>
          <span className="pg-count">{at + 1} / {n}</span>
        </div>
      )}
    </>
  );
}
