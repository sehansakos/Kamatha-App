import { coldSlots } from '../../data/mockData.js';

export default function ColdChainScreen({ onBook }) {
  return (
    <>
      <div className="appbar"><h1>Cold chain</h1></div>
      <div className="content">
        <div className="callout">
          <b>38% of harvest is lost</b> between field and buyer, mostly for want of a cold room in
          the first six hours. Book a slot near your farm before you list.
        </div>
        <div className="section-label">Available near you</div>
        {coldSlots.map((s) => (
          <div className="card" key={s.name}>
            <div className="cc-row">
              <div>
                <div className="cc-name">{s.name}</div>
                <div className="cc-meta">{s.loc} · {s.crates} crates free</div>
              </div>
              <div className="cc-price">
                Rs. {s.price}<span style={{ color: 'var(--ink-soft)', fontSize: 10.5 }}>/kg/day</span>
              </div>
            </div>
            <div className="slots">
              {s.times.map((t) => <span className="slot" key={t}>{t}</span>)}
            </div>
            <button className="btn cc-book" onClick={() => onBook(s.name)}>Book slot</button>
          </div>
        ))}
      </div>
    </>
  );
}
