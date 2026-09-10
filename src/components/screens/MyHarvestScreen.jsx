import { farmer, fmt } from '../../data/mockData.js';

// A lightweight listing card for the farmer's own lots. Kept separate from
// MarketScreen's card (which shows crop art) so this file has no cross-import.
function OwnListingCard({ listing, onSelect }) {
  return (
    <button className="card listing" onClick={() => onSelect(listing.id)} style={{ display: 'block', textAlign: 'left' }}>
      <div className="l-name">{listing.crop} lot</div>
      <div className="l-meta">{listing.qty} kg · Grade {listing.grade} · {listing.loc}</div>
      <div className="price" style={{ marginTop: 6 }}>{fmt(listing.bid)}<span style={{ fontSize: 11 }}>/kg current bid</span></div>
    </button>
  );
}

export default function MyHarvestScreen({ listings, onSelect }) {
  const mine = listings.filter((l) => l.farmer === farmer.name);
  const totalDays = 28;
  const todayIdx = 8;

  return (
    <>
      <div className="appbar"><h1>My harvest</h1></div>
      <div className="content">
        <div className="profile-row">
          <div className="avatar">KP</div>
          <div>
            <div className="prof-name">{farmer.name}</div>
            <div className="prof-meta">{farmer.plot} · {farmer.loc}</div>
          </div>
        </div>
        <div className="earn-tile">
          <div className="k">Earned this Maha season</div>
          <div className="v">{fmt(farmer.earnings)}</div>
          <div className="foot">{farmer.sales} lots sold · avg. 3 buyers bidding per lot</div>
        </div>
        <div className="section-label">Maha 2026 · Sept – Mar</div>
        <div className="season-strip">
          {Array.from({ length: totalDays }).map((_, i) => (
            <div
              key={i}
              className={'season-day' + (i < todayIdx ? ' past' : i === todayIdx ? ' today' : '')}
            />
          ))}
        </div>
        <div style={{ fontSize: 11, color: 'var(--ink-soft)', marginBottom: 4 }}>Today, 9 Sept</div>
        <div className="section-label">Active listings</div>
        {mine.map((l) => (
          <OwnListingCard key={l.id} listing={l} onSelect={onSelect} />
        ))}
      </div>
    </>
  );
}
