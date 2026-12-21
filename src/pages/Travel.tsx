import { useEffect, useRef, useState } from 'react';
import InkStamp from '../components/InkStamp';
import Spread from '../components/Spread';
import { travelEntries } from '../data/travel';
import type { TravelEntry } from '../types';
import styles from './Travel.module.css';

const LAST = travelEntries.length;

/** A passport book: the index first, then a stamped spread for every place. */
export default function Travel() {
  // Spread 0 is the index; spread n is the nth place.
  const [spread, setSpread] = useState(0);
  const book = useRef<HTMLDivElement>(null);
  const entry = travelEntries[spread - 1];

  const turnTo = (n: number) => {
    setSpread(n);
    // The turn links sit at the foot, so after a long page the next one would open out of sight.
    if (book.current && book.current.getBoundingClientRect().top < 0) book.current.scrollIntoView({ block: 'start' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowRight') setSpread((n) => Math.min(n + 1, LAST));
      if (e.key === 'ArrowLeft') setSpread((n) => Math.max(n - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const head = (
    <>
      <p className={styles.eyebrow}>passport book</p>
      <h1 className={styles.title}>Travel</h1>
      <p className={styles.subtitle}>I haven't been many places. But these ones stuck.</p>
    </>
  );

  return (
    <Spread head={head} section="/travel">
      <div ref={book} className={styles.book}>
        <div key={spread} className={styles.pages}>
          {entry ? <Place entry={entry} index={spread - 1} /> : <Index onPick={turnTo} />}
        </div>
      </div>

      <nav className={styles.turns} aria-label="Passport pages">
        <button className={styles.turn} onClick={() => turnTo(spread - 1)} disabled={spread === 0}>← back</button>
        <button className={styles.turn} onClick={() => turnTo(0)} disabled={spread === 0}>index</button>
        <button className={styles.turn} onClick={() => turnTo(spread + 1)} disabled={spread === LAST}>turn the page →</button>
      </nav>
    </Spread>
  );
}

function Index({ onPick }: { onPick: (spread: number) => void }) {
  return (
    <>
      <section className={`${styles.page} ${styles.endpaper}`}>
        <div className={styles.plate}>
          <p className={styles.plateTitle}>Passport</p>
          <p className={styles.plateNote}>to anywhere at all</p>
        </div>
        <p className={styles.tally}>{LAST} {LAST === 1 ? 'place' : 'places'} stamped so far</p>
      </section>

      <section className={styles.page}>
        <h2 className={styles.label}>Places</h2>
        <ol className={styles.index}>
          {travelEntries.map((e, i) => (
            <li key={e.id}>
              <button className={styles.row} onClick={() => onPick(i + 1)}>
                <InkStamp entry={e} index={i} className={styles.smallStamp} fineClassName={styles.fine} />
                <span>
                  <span className={styles.rowName}>{e.destination}</span>
                  <span className={styles.rowRegion}>{e.region} · {e.when}</span>
                </span>
                <span className={styles.rowPage}>p. {(i + 1) * 2}</span>
              </button>
            </li>
          ))}
          <li className={styles.empty}>
            <span className={styles.emptyStamp} aria-hidden="true" />
            <span>room for the next one</span>
          </li>
        </ol>
      </section>
    </>
  );
}

function Place({ entry, index }: { entry: TravelEntry; index: number }) {
  const page = (index + 1) * 2;

  return (
    <>
      <section className={styles.page}>
        <h2 className={styles.placeName}>{entry.destination}</h2>
        <div className={styles.photo}>
          <img src={entry.coverImage} alt={entry.destination} />
        </div>
        <dl className={styles.facts}>
          <div><dt>Where</dt><dd>{entry.region}</dd></div>
          <div><dt>Visited</dt><dd>{entry.when}</dd></div>
          <div><dt>Kind of trip</dt><dd>{entry.tags.join(', ')}</dd></div>
        </dl>
        <div className={styles.stampSpace}>
          <InkStamp entry={entry} index={index} className={styles.bigStamp} />
        </div>
        <p className={styles.folio}>{page}</p>
      </section>

      <section className={styles.page}>
        <h3 className={styles.label}>Notes</h3>
        <p className={styles.excerpt}>{entry.excerpt}</p>
        <div className={styles.prose}>
          {entry.body.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <p className={styles.folio}>{page + 1}</p>
      </section>
    </>
  );
}
