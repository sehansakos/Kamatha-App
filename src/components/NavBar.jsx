const icons = {
  market: <svg viewBox="0 0 24 24"><path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.7H7.5a2 2 0 0 1-2-1.7L4 8Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></svg>,
  myharvest: <svg viewBox="0 0 24 24"><path d="M12 21s7-4.5 7-11a5 5 0 0 0-9-3 5 5 0 0 0-9 3c0 3 2 5.5 4 7" /><path d="M12 21V10" /></svg>,
  coldchain: <svg viewBox="0 0 24 24"><path d="M12 3v18M5 7l14 10M19 7 5 17M2.5 12h19" /></svg>,
  insights: <svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
};

const tabs = [
  ['market', 'Market'],
  ['myharvest', 'My harvest'],
  ['coldchain', 'Cold chain'],
  ['insights', 'Insights']
];

export default function NavBar({ active, onChange }) {
  return (
    <div className="navbar">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          className={'navbtn' + (key === active ? ' active' : '')}
          onClick={() => onChange(key)}
        >
          {icons[key]}
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
