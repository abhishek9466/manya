import { useCallback, useState } from 'react';
import { useInView } from '../hooks/useInView';

const COLORS = ['#F5D0DB', '#F09AB8', '#E8A4B8', '#FCD9E5', '#FFD1A0', '#FFFFFF', '#D4849A'];

function ConfettiPiece({ left, color, size, delay, duration, round }) {
  return (
    <div
      className="confetti-bit"
      style={{
        left,
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: round ? '50%' : '2px',
        '--cdur': duration,
        '--cdel': delay,
      }}
    />
  );
}

function Confetti() {
  const pieces = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    left:     `${Math.random() * 100}%`,
    color:    COLORS[Math.floor(Math.random() * COLORS.length)],
    size:     `${6 + Math.random() * 9}px`,
    delay:    `${(Math.random() * 0.9).toFixed(2)}s`,
    duration: `${(2.2 + Math.random() * 1.4).toFixed(2)}s`,
    round:    Math.random() > 0.55,
  }));

  return (
    <div className="confetti-wrap" aria-hidden="true">
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </div>
  );
}

export default function FinalSection() {
  const [ref, inView] = useInView(0.2);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const handleReveal = useCallback(() => {
    setRevealed(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3800);
  }, []);

  return (
    <section className="final-section">
      {confetti && <Confetti />}

      <div className="section-inner" ref={ref}>
        <div className={`fade-up ${inView ? 'visible' : ''}`}>
          <p className="final-anyway">Anyway&hellip;</p>
          <p className="final-sub">I think that&apos;s enough compliments for one website. 😂</p>

          {!revealed && (
            <button className="btn btn-primary" onClick={handleReveal}>
              One last thing 👀
            </button>
          )}

          <div className={`final-card ${revealed ? 'visible' : ''}`} aria-live="polite">
            <p className="final-card-name">Yes, Manya.</p>
            <p className="final-card-text">
              This entire website counts as your second compliment. 😂🌸
            </p>
          </div>

          <div className={`to-be-continued ${revealed ? 'visible' : ''}`}>
            <p>To be continued&hellip;</p>
            <div className="tiny-flower" aria-hidden="true">🌸</div>
          </div>
        </div>
      </div>
    </section>
  );
}
