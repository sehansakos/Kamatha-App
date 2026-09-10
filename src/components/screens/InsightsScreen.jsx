import { crops, insights, fmt } from '../../data/mockData.js';
import Sparkline from '../Sparkline.jsx';
import { Thumb } from './MarketScreen.jsx';

export default function InsightsScreen() {
  const top = [...insights].sort((a, b) => b.change - a.change)[0];
  const tc = crops[top.crop];

  return (
    <>
      <div className="appbar"><h1>Insights</h1></div>
      <div className="content">
        <div className="card rec-card">
          <div className="k">Best to sell this week</div>
          <h3>{tc.si} · {tc.en}</h3>
          <p>
            Matale district supply is down and Colombo demand is steady — CROPIX regional data
            shows a 5-day scarcity window before the next Maha harvest lands.
          </p>
        </div>
        <div className="section-label">Dambulla DEC · 30-day price movement</div>
        {insights.map((row) => {
          const c = crops[row.crop];
          const up = row.change >= 0;
          return (
            <div className="card ins-card" key={row.crop}>
              <Thumb cropId={row.crop} size={38} />
              <div>
                <div className="ins-name">{c.si}</div>
                <div className="ins-sub">{c.en}</div>
              </div>
              <Sparkline values={row.trend} w={56} h={24} stroke={c.color} />
              <div className="ins-num">
                <div className="ins-price">{fmt(row.price)}</div>
                <div className={'change ' + (up ? 'up' : 'down')}>
                  {up ? '▲' : '▼'} {Math.abs(row.change).toFixed(1)}%
                </div>
              </div>
            </div>
          );
        })}
        <div className="source-note" style={{ marginTop: 16, borderTop: 'none', paddingTop: 0 }}>
          Powered by CROPIX — Sri Lanka's national crop data platform (Ministry of Agriculture / FAO, launched Jan 2026).
        </div>
      </div>
    </>
  );
}
