import { useRef, useState } from 'react';
import NavBar from './components/NavBar.jsx';
import MarketScreen from './components/screens/MarketScreen.jsx';
import BidDetailScreen from './components/screens/BidDetailScreen.jsx';
import ColdChainScreen from './components/screens/ColdChainScreen.jsx';
import InsightsScreen from './components/screens/InsightsScreen.jsx';
import MyHarvestScreen from './components/screens/MyHarvestScreen.jsx';
import { initialListings } from './data/mockData.js';

export default function App() {
  const [listings, setListings] = useState(initialListings);
  const [tab, setTab] = useState('market');
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  };

  const openBid = (id) => setSelectedId(id);
  const closeBid = () => setSelectedId(null);

  const placeBid = (id, amount) => {
    setListings((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, bid: amount, bids: [...l.bids, { who: 'You', amt: amount, t: 'just now' }] }
          : l
      )
    );
    showToast(`Bid placed — you're leading at Rs. ${amount}/kg`);
  };

  const selected = selectedId ? listings.find((l) => l.id === selectedId) : null;

  let screen;
  if (selected) {
    screen = <BidDetailScreen listing={selected} onBack={closeBid} onPlaceBid={placeBid} />;
  } else if (tab === 'market') {
    screen = <MarketScreen listings={listings} onSelect={openBid} />;
  } else if (tab === 'coldchain') {
    screen = <ColdChainScreen onBook={(name) => showToast(`Slot requested — ${name} will confirm by SMS`)} />;
  } else if (tab === 'insights') {
    screen = <InsightsScreen />;
  } else {
    screen = <MyHarvestScreen listings={listings} onSelect={openBid} />;
  }

  return (
    <div className="app-shell">
      <div className="statusbar">
        <span>10:41</span>
        <span>CROPIX synced ✓</span>
      </div>
      <div className="screen-content">{screen}</div>
      {!selected && <NavBar active={tab} onChange={setTab} />}
      <div className={'toast' + (toast ? ' show' : '')}>{toast}</div>
    </div>
  );
}
