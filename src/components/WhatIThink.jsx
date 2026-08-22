import { useInView } from '../hooks/useInView';

const LINES = [
  { text: "You're pretty.",                              special: false },
  { text: "You're funny.",                               special: false },
  { text: "You're surprisingly easy to talk to.",        special: false },
  { text: "You have a beautiful smile.",                 special: false },
  { text: "Your energy is genuinely nice to be around.", special: false },
  { text: "And you're slightly dangerous...",            special: true  },
  { text: "At least according to the reels you send me. 😂", special: false },
];

export default function WhatIThink() {
  const [headRef, headInView] = useInView(0.2);
  const [linesRef, linesInView] = useInView(0.1);
  const [finalRef, finalInView] = useInView(0.3);

  return (
    <section className="think-section">
      <div className="section-inner">
        <div ref={headRef} className={`think-heading fade-up ${headInView ? 'visible' : ''}`}>
          <h2 className="heading-script heading-md">Okay, jokes apart&hellip;</h2>
        </div>

        <div ref={linesRef} className="think-lines">
          {LINES.map((line, i) => (
            <p
              key={i}
              className={`think-line ${line.special ? 'special' : ''} ${linesInView ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              {line.text}
            </p>
          ))}
        </div>

        <p ref={finalRef} className={`think-final ${finalInView ? 'visible' : ''}`}>
          I&apos;m glad I asked you out. 🌸
        </p>
      </div>
    </section>
  );
}
