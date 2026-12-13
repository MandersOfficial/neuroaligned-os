const FEATURES = [
  {
    stroke: '#A48BFF',
    title: 'Energy-based planning',
    desc: 'Most planners assume you wake up fresh every day. Yours rebuilds itself around the energy you actually have, so the big push doesn\u2019t cost you the following week.',
    icon: <><path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="12" r="4" strokeWidth="1.8" /></>,
  },
  {
    stroke: '#6FE3C4',
    title: 'Body doubling, built in',
    desc: 'Avoidance grows in silence. Work alongside someone in real time, cameras off if you prefer, and the task you\u2019ve dodged for 9 days takes 20 minutes.',
    icon: <><circle cx="8" cy="9" r="3" strokeWidth="1.8" /><circle cx="17" cy="9" r="3" strokeWidth="1.8" /><path d="M2.5 20c.7-3.3 3-5 5.5-5s4.8 1.7 5.5 5M13 20c.7-3.3 3-5 5.5-5s4.8 1.7 5.5 5" strokeWidth="1.8" strokeLinecap="round" /></>,
  },
  {
    stroke: '#F58FB4',
    title: 'Shame-free tracking',
    desc: 'Burnout feeds on the story that you\u2019re falling behind. This tracks what you actually did — and logs progress without a running commentary of judgment.',
    icon: <path d="M4 12l5 5L20 6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    stroke: '#F3B562',
    title: 'Dopamine-friendly momentum',
    desc: 'All-or-nothing is a burnout engine: 14-hour days, then a week of nothing. Small wins and real rewards keep you moving at a pace you can hold past month 3.',
    icon: <path d="M12 2l2.6 6.5L21 11l-6.4 2.5L12 20l-2.6-6.5L3 11l6.4-2.5L12 2z" strokeWidth="1.6" strokeLinejoin="round" />,
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="wrap">
        <div className="features-head">
          <div>
            <span className="eyebrow">The OS, module by module</span>
            <h2>Infrastructure for a different kind of brain.</h2>
          </div>
          <p>Four modules, each built to remove one specific way neurodivergent founders burn out.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="feature-card">
              <span className="feature-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={f.stroke}>{f.icon}</svg>
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}