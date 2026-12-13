const PAINS = [
  ['01', 'Color-coded planners and habit trackers that hold together for exactly four days.'],
  ['02', 'Productivity gurus telling you to "just be consistent" — as if consistency were a personality trait you\u2019re missing.'],
  ['03', 'Shame every time the system breaks, instead of the system getting rebuilt around how you actually work.']];


export default function Empathy() {
  return (
    <section className="empathy">
      <div className="wrap empathy-grid">
        <div>
          <span className="eyebrow">You\u2019ve tried the planners</span>
          <h2>Every system you tried assumed a brain that isn\u2019t yours — then blamed you when it broke.</h2>
          <p className="empathy-lede">
            The story became that you were the broken part. It wasn\u2019t true the first time, and it isn\u2019t true now.
          </p>
        </div>

        <div className="pain-list">
          {PAINS.map(([num, text]) =>
          <div key={num} className="pain-row">
              <span className="num">{num}</span>
              <p>{text}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}