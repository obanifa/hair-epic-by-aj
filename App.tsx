import React, { useState, useEffect } from 'react';
import Logo from './Logo';

interface Booking {
  id: string;
  clientName: string;
  phone: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  locationType: string;
  status: 'Confirmed' | 'Completed';
}

const SERVICES = [
  { id: '1', cat: 'Wig & Women', name: 'HD Frontal Wig Installation', time: '2 hrs', price: 25000, desc: 'Melted lace customization, plucking & silk press.' },
  { id: '2', cat: 'Wig & Women', name: 'Knotless Box Braids / Boho Braids', time: '4 hrs', price: 30000, desc: 'Tension-free neat parting with complimentary mousse finish.' },
  { id: '3', cat: 'Men & Barbering', name: 'Executive Haircut, Beard Trim & Dye', time: '1 hr', price: 8000, desc: 'Precision fade, hot towel treatment & sharp line-up.' },
  { id: '4', cat: 'Men & Barbering', name: 'Men Dreadlocks / Twist Retwist', time: '2 hrs', price: 15000, desc: 'Clean parting, palm-roll retwist & scalp oil therapy.' },
  { id: '5', cat: 'Kids Salon', name: 'Kids Cornrows / Beads & Styling', time: '2 hrs', price: 10000, desc: 'Gentle, painless braiding & cute styling for boys & girls.' },
  { id: '6', cat: 'Kids Salon', name: 'Kids Executive Haircut & Trim', time: '45 mins', price: 5000, desc: 'Kid-friendly clean cut with soft brush & after-care.' },
];

const SLOTS = ['09:00 AM', '11:00 AM', '01:30 PM', '03:30 PM', '05:30 PM'];
export default function App() {
  const [view, setView] = useState<'client' | 'admin'>('client');
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(SERVICES[0]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('11:00 AM');
  const [loc, setLoc] = useState('In-Salon (79, Ogudu Rd)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [lastBooked, setLastBooked] = useState<Booking | null>(null);
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('hair_epic_aj_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hair_epic_aj_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const total = selected.price + (loc.includes('Home') ? 5000 : 0);
  const cats = ['All', 'Wig & Women', 'Men & Barbering', 'Kids Salon'];
  const list = cat === 'All' ? SERVICES : SERVICES.filter((s) => s.cat === cat);

  const bookNow = () => {
    if (!name.trim() || !phone.trim()) return alert('Enter your name and WhatsApp number');
    const item: Booking = {
      id: `HE-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: name.trim(),
      phone: phone.trim(),
      serviceName: selected.name,
      price: total,
      date,
      time,
      locationType: loc,
      status: 'Confirmed',
    };
    setBookings([item, ...bookings]);
    setLastBooked(item);
    setName(''); setPhone(''); setNotes('');
  };

  const sendWhatsApp = (b: Booking) => {
    const msg = `Hello HairEpicbyAJ! Ref: ${b.id}, Name: ${b.clientName}, Service: ${b.serviceName}, Date: ${b.date} at ${b.time}, Location: ${b.locationType}, Total: ₦${b.price.toLocaleString()}`;
    window.open(`https://wa.` + `me/2347050273777?text=${encodeURIComponent(msg)}`, '_blank');
  };
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      <header className="sticky top-0 z-30 bg-neutral-950/95 border-b border-amber-500/20 px-4 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Logo />
          <div className="flex gap-1.5 bg-neutral-900 p-1 rounded-full border border-neutral-800">
            <button onClick={() => setView('client')} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${view === 'client' ? 'bg-amber-500 text-neutral-950' : 'text-neutral-300'}`}>
              Book Session
            </button>
            <button onClick={() => setView('admin')} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${view === 'admin' ? 'bg-amber-500 text-neutral-950' : 'text-neutral-300'}`}>
              Aj&apos;s Desk ({bookings.length})
            </button>
          </div>
        </div>
      </header>

      {view === 'client' ? (
        <main className="max-w-5xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-neutral-900 border border-amber-500/20 rounded-2xl p-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#E64980]">Unisex / Kids Salon • Lagos</span>
              <h2 className="text-2xl font-bold text-white mt-1">Flawless Installs, Sharp Cuts &amp; Kids Styling.</h2>
              <p className="text-xs text-neutral-400 mt-1">Visit us at 79, Ogudu Road, Lagos or book a home service session.</p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`px-3.5 py-1.5 rounded-full text-xs font-medium border ${cat === c ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-neutral-900 border-neutral-800 text-neutral-400'}`}>
                  {c}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {list.map((s) => (
                <button key={s.id} onClick={() => setSelected(s)} className={`text-left p-4 rounded-2xl border flex flex-col justify-between ${selected.id === s.id ? 'bg-amber-500/10 border-amber-400' : 'bg-neutral-900 border-neutral-800'}`}>
                  <div>
                    <div className="flex justify-between text-[10px] uppercase text-amber-400 font-semibold">
                      <span>{s.cat}</span>
                      <span className="text-neutral-400">{s.time}</span>
                    </div>
                    <h3 className="font-semibold text-white mt-1">{s.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1">{s.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-800 flex justify-between items-center">
                    <span className="font-bold text-amber-400">₦{s.price.toLocaleString()}</span>
                    <span className="text-xs text-amber-300">{selected.id === s.id ? 'Selected ✓' : 'Select →'}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4 sticky top-24">
              <h3 className="text-xl font-bold text-amber-400">Book Your Session</h3>
              {lastBooked && (
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-emerald-300">
                    <span>Reserved ({lastBooked.id})</span>
                    <button onClick={() => setLastBooked(null)}>✕</button>
                  </div>
                  <p className="text-xs text-neutral-200">{lastBooked.serviceName} on {lastBooked.date} at {lastBooked.time}.</p>
                  <button onClick={() => sendWhatsApp(lastBooked)} className="w-full py-2 rounded-lg bg-emerald-500 text-neutral-950 font-bold text-xs">
                    Send Slip on WhatsApp (07050273777) →
                  </button>
                </div>
              )}
              <div className="p-3 rounded-xl bg-neutral-950 border border-amber-500/30 flex justify-between items-center">
                <span className="text-sm font-semibold text-white">{selected.name}</span>
                <span className="text-sm font-bold text-amber-400">₦{selected.price.toLocaleString()}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white" />
                <select value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white">
                  {SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['In-Salon (79, Ogudu Rd)', 'Home Service (+₦5,000)'].map((opt) => (
                  <button key={opt} type="button" onClick={() => setLoc(opt)} className={`py-2 px-2 rounded-xl text-xs font-semibold border ${loc === opt ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-neutral-950 border-neutral-800 text-neutral-400'}`}>
                    {opt}
                  </button>
                ))}
              </div>
              <input type="text" placeholder="Your Full Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white" />
              <input type="tel" placeholder="WhatsApp Number (080...)" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white" />
              <input type="text" placeholder="Hair notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white" />
              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center">
                <span className="text-xs text-neutral-400">Total Fee</span>
                <span className="text-xl font-bold text-amber-400">₦{total.toLocaleString()}</span>
              </div>
              <button type="button" onClick={bookNow} className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm">
                Confirm Appointment
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main className="max-w-3xl mx-auto w-full px-4 py-10 flex-1">
          {!unlocked ? (
            <div className="max-w-xs mx-auto bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center space-y-4">
              <h2 className="text-xl font-bold text-amber-400">Aj&apos;s Stylist Desk</h2>
              <p className="text-xs text-neutral-400">Enter Salon PIN (Default: 1234)</p>
              <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full text-center tracking-[0.5em] text-xl py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-white" />
              <button onClick={() => (pin === '1234' ? setUnlocked(true) : alert('Wrong PIN (Try 1234)'))} className="w-full py-2.5 rounded-xl bg-amber-500 text-neutral-950 font-bold text-sm">
                Unlock Schedule
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-amber-400">Appointments ({bookings.length})</h2>
                <button onClick={() => setUnlocked(false)} className="text-xs text-neutral-400 underline">Lock Desk</button>
              </div>
              {bookings.length === 0 ? (
                <div className="p-8 text-center bg-neutral-900 rounded-2xl border border-neutral-800 text-xs text-neutral-400">
                  No bookings yet. Switch to &ldquo;Book Session&rdquo; to test!
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 flex justify-between items-center gap-4">
                    <div>
                      <span className="text-xs font-mono text-amber-400">{b.id}</span>
                      <h4 className="font-bold text-white">{b.clientName} <span className="text-xs font-normal text-neutral-400">({b.phone})</span></h4>
                      <p className="text-xs text-neutral-300 mt-0.5">{b.serviceName} • {b.date} at {b.time} • {b.locationType}</p>
                    </div>
                    <button onClick={() => setBookings(bookings.map((x) => (x.id === b.id ? { ...x, status: x.status === 'Completed' ? 'Confirmed' : 'Completed' } : x)))} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${b.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500 text-neutral-950'}`}>
                      {b.status}
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      )}

      <footer className="border-t border-neutral-900 py-6 px-4 text-center text-xs text-neutral-400 space-y-1">
        <p className="font-semibold text-amber-400">HairEpicbyAJ • Unisex / Kids Salon • 79, Ogudu Road, Lagos</p>
        <p>Tel / WhatsApp: 07050273777 • Designed &amp; Built by ObaNiFaa Design</p>
      </footer>
    </div>
  );
}
