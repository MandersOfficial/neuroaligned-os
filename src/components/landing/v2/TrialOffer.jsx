import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

const DAYS = [
  ['Day 1', 'Map how your focus and energy actually move. Ten minutes, no personality quiz, no diagnosis required.'],
  ['Week 1', 'Your OS assembles around that map. Tasks get sized to the energy you have, not the energy you wish you had.'],
  ['Day 14', 'You decide. Keep the system, or walk away with everything you put into it.'],
];

const PROMISES = ['No card needed', 'Full access', 'Cancel in two clicks', 'Keep your data'];

export default function TrialOffer() {
  const navigate = useNavigate();

  return (
    <section className="trial" id="start">
      <div className="wrap">
        <div className="trial-panel">
          <div className="trial-main">
            <span className="eyebrow">The offer</span>
            <h2>Fourteen days of the whole thing. Free.</h2>
            <p className="trial-lede">
              Not a locked demo. Every module is open from the first minute, so you find out whether this
              fits your brain before you spend anything.
            </p>

            <ol className="trial-days">
              {DAYS.map(([day, text]) => (
                <li key={day}>
                  <span className="day-num">{day}</span>
                  <p>{text}</p>
                </li>
              ))}
            </ol>

            <div className="trial-chips">
              {PROMISES.map((p) => (
                <span key={p} className="chip"><Check />{p}</span>
              ))}
            </div>
          </div>

          <aside className="trial-stub">
            <div className="stub-label">14-day free trial</div>
            <div className="stub-big">$0</div>
            <div className="stub-note">Then you decide.</div>
            <button className="btn btn-lg stub-btn" onClick={() => navigate('/register')}>
              Start my free trial
            </button>
            <div className="stub-fine">No card · Cancel in two clicks</div>
          </aside>
        </div>
      </div>
    </section>
  );
}