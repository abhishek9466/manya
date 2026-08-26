import { useEffect, useMemo, useState } from 'react';
import { useInView } from '../hooks/useInView';

const CARE_LINES = [
  'I really care about you.',
  'I genuinely love spending time with you.',
  'Seeing you happy makes me happy too.',
  "And whatever happens, I don't want my overthinking to take away from all the nice moments we're having.",
];

const PLAN_LINES = [
  '🌸 Kuchu Puchu stays happy.',
  '😊 Kuchu Puchu keeps smiling.',
  '🧠 I stop giving my brain unnecessary overtime.',
  '😂 And we go back to our regularly scheduled nonsense.',
];

function CheerBurst({ active }) {
  const petals = useMemo(
    () => Array.from({ length: 16 }, (_, i) => ({
      id: `petal-${i}`,
      left: `${12 + Math.random() * 76}%`,
      size: `${16 + Math.random() * 14}px`,
      delay: `${(Math.random() * 0.28).toFixed(2)}s`,
      duration: `${(1.8 + Math.random() * 1.1).toFixed(2)}s`,
      drift: `${(-30 + Math.random() * 60).toFixed(0)}px`,
      rotation: `${(-24 + Math.random() * 48).toFixed(0)}deg`,
      symbol: Math.random() > 0.45 ? '🌸' : '✦',
    })),
    [active]
  );

  if (!active) return null;

  return (
    <div className="mood-burst" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className={`burst-piece ${petal.symbol === '🌸' ? 'flower' : 'sparkle'}`}
          style={{
            left: petal.left,
            fontSize: petal.size,
            '--burst-delay': petal.delay,
            '--burst-duration': petal.duration,
            '--burst-drift': petal.drift,
            '--burst-rotation': petal.rotation,
          }}
        >
          {petal.symbol}
        </span>
      ))}
    </div>
  );
}

export default function MoodFixSection() {
  const [ref, inView] = useInView(0.12);
  const [smiled, setSmiled] = useState(false);
  const [burstActive, setBurstActive] = useState(false);

  useEffect(() => {
    if (!burstActive) return undefined;
    const id = setTimeout(() => setBurstActive(false), 2600);
    return () => clearTimeout(id);
  }, [burstActive]);

  const handleSmile = () => {
    setSmiled(true);
    setBurstActive(true);
  };

  return (
    <section className="mood-fix-section">
      <CheerBurst active={burstActive} />

      <div className="section-inner mood-fix-inner" ref={ref}>
        <div className={`mood-fix-card card fade-up ${inView ? 'visible' : ''}`}>
          <div className="update-badge">🚨 Important Update 🚨</div>

          <p className="mood-fix-intro">After careful consideration, your official name has been updated.</p>

          <div className={`nickname-panel ${inView ? 'visible' : ''}`}>
            <p className="old-name">Devi Ji ❌</p>
            <div className="name-arrow" aria-hidden="true">↓</div>
            <p className="new-name">Kuchu Puchu 🌸😂</p>
          </div>

          <p className="nickname-note">Yes. It&apos;s official now. No appeals accepted.</p>

          <div className="mood-copy">
            <h2 className="heading-script heading-md">Okay Kuchu Puchu, ek choti si baat... 🌸</h2>
            <p>I was just overthinking today.</p>
            <p>That&apos;s honestly the only reason I messaged you like that.</p>
            <p>Sometimes my brain takes one small thought and turns it into an entire Netflix series 😂</p>
            <p>I never wanted to make your day heavy or make you feel sad.</p>
            <p className="warm-line">So I&apos;m genuinely sorry if I made you feel even a little bad today. 🌸</p>
          </div>

          <div className={`reassurance-block ${inView ? 'visible' : ''}`}>
            <p className="reassurance-main">Everything is good.</p>
            <p className="reassurance-pop">Seriously. 😊</p>
            <p>Don&apos;t let my overthinking make you overthink too. 😂</p>
            <p>
              You just be happy, keep smiling, and continue being the Kuchu Puchu that somehow got her own website. 🌸
            </p>
          </div>

          <div className="care-block">
            <p className="care-title">And just so you know...</p>
            <div className="care-lines">
              {CARE_LINES.map((line, index) => (
                <p
                  key={line}
                  className={`care-line ${inView ? 'visible' : ''}`}
                  style={{ transitionDelay: `${220 + index * 130}ms` }}
                >
                  {line}
                </p>
              ))}
            </div>
            <p className={`care-close ${inView ? 'visible' : ''}`}>I&apos;m happy that I met you. 🌸</p>
          </div>

          <div className="plan-block">
            <p className="plan-title">So today&apos;s plan is very simple:</p>
            <div className="plan-list">
              {PLAN_LINES.map((line, index) => (
                <p
                  key={line}
                  className={`plan-line ${inView ? 'visible' : ''}`}
                  style={{ transitionDelay: `${420 + index * 120}ms` }}
                >
                  {line}
                </p>
              ))}
            </div>
            <p className="plan-final">Everything is good, Kuchu Puchu. ❤️</p>
            <p className="plan-subfinal">No more overthinking from my side today. Pakka. 😂</p>
          </div>

          <div className="smile-action">
            <button className="btn btn-primary" onClick={handleSmile}>
              {smiled ? 'There we go 😊' : 'Smile now, Kuchu Puchu 🌸'}
            </button>

            {smiled && <p className="smile-note visible">Take care, Kuchu Puchu. You matter to me. 🌸</p>}
          </div>
        </div>
      </div>
    </section>
  );
}