import { useState } from 'react';
import { crops, fmt } from '../../data/mockData.js';
import Sparkline from '../Sparkline.jsx';

export default function BidDetailScreen({ listing, onBack, onPlaceBid }) {
  const [value, setValue] = useState('');
  const c = crops[listing.crop];
  const bids = [...listing.bids].sort((a, b) => b.amt - a.amt);
  const leaderAmt = bids.length ? bids[0].amt : listing.bid;

  const submit = () => {
    let val = parseInt(value, 10);
    if (!val || val <= leaderAmt) val = leaderAmt + 5;
    onPlaceBid(listing.id, val);
    setValue('');
  };

  return (
    <>
      <div className="appbar">
        <button className="backrow" onClick={onBack}>
          <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
          Market
        </button>
      </div>
      <div className="content">
        <div className="hero-thumb" style={{ background: c.color }}>{c.letter}</div>
        <h1 style={{ fontFamily: 'Fraunces', fontSize: 20, margin: '0 0 4px' }}>
          {c.si} <span style={{ fontWeight: 400, color: 'var(--ink-soft)', fontSize: 15 }}>· {c.en}</span>
        </h1>
        <div className="farmer-line">
          Listed by <b style={{ color: 'var(--ink)' }}>{listing.farmer}</b> · {listing.loc}{' '}
          <span className="badge verified">CROPIX-verified plot</span>
        </div>
        <div className="stat-grid">
          <div className="stat-tile"><div className="v">{listing.qty} kg</div><div className="k">Quantity</div></div>
          <div className="stat-tile"><div className="v">Grade {listing.grade}</div><div className="k">Quality</div></div>
          <div className="stat-tile"><div className="v">{listing.ends}</div><div className="k">Time left</div></div>
        </div>
        <div className="section-label">Dambulla DEC price trend · 14 days</div>
        <div className="card" style={{ padding: '10px 12px' }}>
          <Sparkline values={listing.trend} w={320} h={56} stroke={c.color} />
        </div>
        <div className="section-label">Bid history · {bids.length} bids</div>
        <div className="bidlist">
          {!bids.length && (
            <div style={{ fontSize: 12.5, color: 'var(--ink-soft)' }}>
              Be the first buyer to bid on this lot.
            </div>
          )}
          {bids.map((b, i) => (
            <div key={i} className={'bidrow' + (i === 0 ? ' leading' : '')}>
              <span className="who">
                {b.who}
                {i === 0 && <> · <b style={{ color: 'var(--leaf)' }}>leading</b></>}
              </span>
              <span className="amt">{fmt(b.amt)}</span>
            </div>
          ))}
        </div>
        <div className="bidbox">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={`Rs. ${leaderAmt + 5} or more`}
          />
          <button className="btn primary" onClick={submit}>Place bid</button>
        </div>
      </div>
    </>
  );
}
