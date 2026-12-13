import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Analytics } from '@/lib/analytics';

const STATES = {
  hyperfocus: {
    headline: 'Ride the wave.',
    sub: "Your capacity is high — the OS clears the runway for deep work.",
    border: 'var(--gold-deep)',
    tasks: [
    ['Finish the launch page copy', '2.5 hrs'],
    ['Batch-record 3 podcast intros', '1 hr'],
    ['Ship the pricing update', '45 min']]

  },
  steady: {
    headline: 'Keep it moving.',
    sub: 'Balanced capacity — a mix of focused work and lighter admin.',
    border: 'var(--sage-deep)',
    tasks: [
    ['Reply to 5 client emails', '30 min'],
    ['Draft next week\u2019s content', '1 hr'],
    ['Quick check-in call', '20 min']]

  },
  low: {
    headline: 'Protect the floor.',
    sub: "Low spoons today — the OS trims the list to what actually matters.",
    border: 'var(--rose-deep)',
    tasks: [
    ['One small task: invoice follow-up', '10 min'],
    ['Rest block (protected)', '—'],
    ['Optional: skim inbox', '5 min']]

  }
};

const PROMISES = ['No card needed', 'Full access', 'Cancel anytime'];

export default function Hero() {
  const navigate = useNavigate();
  const [state, setState] = useState('hyperfocus');
  const s = STATES[state];

  const handleStart = () => {
    Analytics.heroCTAClicked();
    navigate('/register');
  };

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">Built by neurodivergent founders who burned out first</span>
          <h1>Your brain was never<br />the problem. <em>Your systems<br />were.</em></h1>
          <p className="lead lead-hook">The crash after every big push isn't a character flaw. It's what happens when a business runs on willpower instead of energy.</p>
          <p className="lead lead-sub">NeuroAligned OS plans around the capacity you actually have — so a hyperfocus sprint doesn't end in a shutdown, a low day doesn't turn into shame, and you can keep earning without spending yourself to do it.</p>

          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={handleStart}>Start 14 days free</button>
            <a
              href="#how"
              className="btn btn-ghost btn-lg"
              onClick={(e) => { e.preventDefault(); document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              See how it works
            </a>
          </div>

          <div className="offer-chips">
            {PROMISES.map((p) => (
              <span key={p} className="chip"><Check />{p}</span>
            ))}
          </div>
        </div>

        <div id="demo" className="demo-card">
          <div className="demo-topbar">
            <span className="demo-dot" /><span className="demo-dot" /><span className="demo-dot" />
            <span className="demo-title">Today · Your OS</span>
          </div>
          <div className="state-toggle" role="group" aria-label="Brain state">
            {Object.entries(STATES).map(([key]) =>
            <button
              key={key}
              className="state-btn"
              data-state={key}
              aria-pressed={state === key}
              onClick={() => setState(key)}>
              
                {key === 'low' ? 'Low spoons' : key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            )}
          </div>
          <div className="demo-body">
            <div className="demo-headline">{s.headline}</div>
            <p className="demo-sub">{s.sub}</p>
            <div className="demo-tasks">
              {s.tasks.map(([label, tag]) =>
              <div key={label} className="demo-task" style={{ borderLeftColor: s.border }}>
                  <span>{label}</span>
                  <span className="tag">{tag}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}