import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const REVEALS = [
  { text: 'You forget things.',              className: 'prob-line big',  delay: 0    },
  { text: 'A LOT. 😂',                       className: 'prob-line big',  delay: 700  },
  { text: 'So I made a website.',            className: 'prob-line',      delay: 1400 },
  { text: "Now you can't say I never told you. 😂", className: 'prob-line', delay: 2200 },
];

export default function OneProblem() {
  const [ref, inView] = useInView(0.2);
  const [step, setStep] = useState(0);

  const handleClick = () => {
    if (step > 0) return;
    setStep(1);
    REVEALS.slice(1).forEach((_, i) => {
      setTimeout(() => setStep(i + 2), REVEALS[i + 1].delay);
    });
  };

  return (
    <section className="problem-section">
      <div className="section-inner" ref={ref}>
        <div className={`problem-heading fade-up ${inView ? 'visible' : ''}`}>
          <h2 className="heading-script heading-md">
            There is ONE problem though&hellip;&nbsp;👀
          </h2>
        </div>

        {step === 0 && (
          <div className={`fade-up ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s', marginTop: 32 }}>
            <button className="btn btn-secondary" onClick={handleClick}>
              What?&nbsp;🤔
            </button>
          </div>
        )}

        {step > 0 && (
          <div className="problem-lines">
            {REVEALS.map((item, i) => (
              <p key={i} className={`${item.className} ${step > i ? 'show' : ''}`}>
                {item.text}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
