import { crops, fmt } from '../../data/mockData.js';
import Sparkline from '../Sparkline.jsx';

function Thumb({ cropId, size }) {
  const c = crops[cropId];
  return (
    <div
      className="thumb"
      style={{ width: size, height: size, fontSize: size * 0.36, background: c.color }}
    >
      {c.letter}
    </div>
  );
}

function ListingCard({ listing, onSelect }) {
  const c = crops[listing.crop];
  return (
    <button className="card listing" onClick={() => onSelect(listing.id)}>
      <Thumb cropId={listing.crop} size={52} />
      <div className="l-body">
        <div className="l-name">
          {c.si} <span>· {c.en}</span>
        </div>
        <div className="l-meta">{listing.qty} kg · Grade {listing.grade} · {listing.loc}</div>
        <div className="l-bottom">
          <div>
            <div className="price">
              {fmt(listing.bid)}
              <span style={{ fontSize: 11, color: 'var(--ink-soft)' }}>/kg</span>
            </div>
            <div className="price-sub">{listing.bids.length ? `${listing.bids.length} bids` : 'no bids yet'}</div>
          </div>
          <Sparkline values={listing.trend} w={64} h={26} stroke={c.color} />
        </div>
      </div>
    </button>
  );
}

export default function MarketScreen({ listings, onSelect }) {
  const sorted = [...listings].sort((a, b) => (a.urgent ? 0 : 1) - (b.urgent ? 0 : 1));
  return (
    <>
      <div className="appbar">
        <div className="appbar-row">
          <h1>Market</h1>
          <span className="filterchip">Dambulla DEC ▾</span>
        </div>
      </div>
      <div className="content">
        <div className="section-label">Live auctions · ending soonest</div>
        {sorted.map((l) => (
          <ListingCard key={l.id} listing={l} onSelect={onSelect} />
        ))}
      </div>
    </>
  );
}

export { Thumb };
