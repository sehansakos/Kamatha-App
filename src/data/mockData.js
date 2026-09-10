// Mock data mirroring the Kamatha prototype, for local development without
// a live CROPIX / bidding backend. Replace each export with a real API call
// (see README "Wiring up real data") once the backend endpoints exist.

export const crops = {
  wambatu:  { si: 'Wambatu',  en: 'Brinjal',      letter: 'W', color: 'var(--accent-d)' },
  bandakka: { si: 'Bandakka', en: 'Okra',          letter: 'B', color: 'var(--accent-c)' },
  karat:    { si: 'Karat',    en: 'Carrot',        letter: 'K', color: 'var(--accent-b)' },
  gova:     { si: 'Gova',     en: 'Cabbage',       letter: 'G', color: 'var(--accent-a)' },
  miris:    { si: 'Miris',    en: 'Green chili',   letter: 'M', color: 'var(--rust)' }
};

export const initialListings = [
  {
    id: 'l1', crop: 'wambatu', farmer: 'K. Priyantha', loc: 'Girandurukotte',
    qty: 180, grade: 'A', bid: 158, ends: '2h 14m', urgent: false,
    trend: [142, 144, 143, 146, 148, 147, 150, 151, 150, 153, 155, 154, 157, 158],
    bids: [
      { who: 'Cargills DEC buyer', amt: 150, t: 'Mon 09:02' },
      { who: 'Ape Vegetable Ltd', amt: 154, t: 'Mon 11:40' },
      { who: 'Dambulla trader #12', amt: 158, t: 'Tue 08:15' }
    ]
  },
  {
    id: 'l2', crop: 'bandakka', farmer: 'S. Kamala', loc: 'Dambulla',
    qty: 90, grade: 'B', bid: 216, ends: '5h 02m', urgent: false,
    trend: [224, 221, 219, 222, 220, 218, 215, 213, 214, 212, 210, 213, 215, 216],
    bids: [
      { who: 'Colombo wholesaler', amt: 210, t: 'Tue 07:20' },
      { who: 'Manning Market agent', amt: 216, t: 'Tue 09:55' }
    ]
  },
  {
    id: 'l3', crop: 'karat', farmer: 'N. Sunil', loc: 'Nuwara Eliya',
    qty: 320, grade: 'A', bid: 189, ends: '47m', urgent: true,
    trend: [168, 169, 171, 170, 173, 175, 176, 178, 180, 182, 184, 186, 188, 189],
    bids: [
      { who: 'Keells buyer', amt: 170, t: 'Mon 06:10' },
      { who: 'Dambulla trader #4', amt: 178, t: 'Mon 14:22' },
      { who: 'Upcountry Fresh Co-op', amt: 184, t: 'Tue 07:05' },
      { who: 'Cargills DEC buyer', amt: 189, t: 'Tue 10:41' }
    ]
  },
  {
    id: 'l4', crop: 'gova', farmer: 'P. Nimal', loc: 'Welimada',
    qty: 260, grade: 'A', bid: 95, ends: '1d 3h', urgent: false,
    trend: [118, 115, 112, 110, 108, 105, 103, 101, 100, 99, 98, 97, 96, 95],
    bids: []
  },
  {
    id: 'l5', crop: 'miris', farmer: 'R. Chandrika', loc: 'Matale',
    qty: 60, grade: 'A', bid: 512, ends: '3h 40m', urgent: false,
    trend: [420, 428, 435, 440, 452, 460, 468, 478, 485, 492, 498, 505, 508, 512],
    bids: [
      { who: 'Spice Trade Lanka', amt: 480, t: 'Tue 06:30' },
      { who: 'Dambulla trader #7', amt: 498, t: 'Tue 09:12' },
      { who: 'Colombo wholesaler', amt: 512, t: 'Tue 11:02' }
    ]
  }
];

export const coldSlots = [
  { name: 'Dambulla Reefer Hub', loc: 'Dambulla DEC · 4 km', crates: 120, price: 6, times: ['6:00 AM', '10:00 AM', '2:00 PM'] },
  { name: 'Uva Cold Store', loc: 'Bandarawela · 22 km', crates: 40, price: 8, times: ['7:00 AM', '1:00 PM'] },
  { name: 'Matale Fresh Chain', loc: 'Matale town · 11 km', crates: 75, price: 5.5, times: ['6:00 AM', '9:00 AM', '12:00 PM', '4:00 PM'] }
];

export const insights = [
  { crop: 'miris', price: 512, change: 18.6, trend: [420, 428, 435, 440, 452, 460, 468, 478, 485, 492, 498, 505, 508, 512] },
  { crop: 'karat', price: 189, change: 7.9, trend: [168, 169, 171, 170, 173, 175, 176, 178, 180, 182, 184, 186, 188, 189] },
  { crop: 'wambatu', price: 158, change: 4.2, trend: [142, 144, 143, 146, 148, 147, 150, 151, 150, 153, 155, 154, 157, 158] },
  { crop: 'bandakka', price: 216, change: -2.1, trend: [224, 221, 219, 222, 220, 218, 215, 213, 214, 212, 210, 213, 215, 216] },
  { crop: 'gova', price: 95, change: -11.4, trend: [118, 115, 112, 110, 108, 105, 103, 101, 100, 99, 98, 97, 96, 95] }
];

export const farmer = {
  name: 'K. Priyantha',
  loc: 'Girandurukotte, Badulla District',
  plot: '1.5 acres',
  earnings: 284600,
  sales: 6
};

export const fmt = (n) => 'Rs. ' + Number(n).toLocaleString('en-LK', { maximumFractionDigits: 0 });
