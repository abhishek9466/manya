import { useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';

const OBSERVATIONS = [
  { emoji: '🍰', title: 'Desserts are serious business.',           sub: 'Non-negotiable. No compromises.' },
  { emoji: '🍕', title: 'Your taste buds have ridiculously high standards.', sub: 'And somehow everything still measures up.' },
  { emoji: '🚨', title: 'Self-proclaimed "bhot khatarnak ladiz."',  sub: 'Investigation ongoing.' },
  { emoji: '😂', title: 'You forget things suspiciously often.',     sub: 'Hence... this website.' },
  { emoji: '😊', title: 'That smile is slightly distracting.',       sub: 'Fact. Moving on.' },
  { emoji: '👀', title: "You notice when someone isn't making enough eye contact.", sub: 'Noted. Working on it.' },
];

function Typewriter({ text, trigger }) {
  const [chars, setChars] = useState('');
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    if (!trigger || done) return;
    idx.current = 0;
    setChars('');

    const id = setInterval(() => {
      idx.current += 1;
      setChars(text.slice(0, idx.current));
      if (idx.current >= text.length) {
        clearInterval(id);
        setTimeout(() => setDone(true), 1800);
      }
    }, 55);

    return () => clearInterval(id);
  }, [trigger, text, done]);

  if (!trigger) return null;

  return (
    <span className={`typewriter-cursor ${done ? 'done' : ''}`}>
      {chars}
    </span>
  );
}

function ObsCard({ obs, visible, delay }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [visible, delay]);

  return (
    <div className={`card obs-card fade-up ${show ? 'visible' : ''}`}>
      <span className="obs-emoji" aria-hidden="true">{obs.emoji}</span>
      <div className="obs-text">
        <strong>{obs.title}</strong>
        {obs.sub && <span>{obs.sub}</span>}
      </div>
    </div>
  );
}

export default function ThingsFiguredOut() {
  const [headRef, headInView] = useInView(0.2);
  const [cardsRef, cardsInView] = useInView(0.05);
  const [typingRef, typingInView] = useInView(0.6);

  return (
    <section className="things-section" id="things">
      <div className="section-inner">
        <div ref={headRef} className={`things-heading fade-up ${headInView ? 'visible' : ''}`}>
          <h2 className="heading-script heading-md">
            Things I&apos;ve figured out about you so far...
          </h2>
        </div>

        <div ref={cardsRef} className="cards-grid">
          {OBSERVATIONS.map((obs, i) => (
            <ObsCard key={i} obs={obs} visible={cardsInView} delay={i * 110} />
          ))}
        </div>

        <p ref={typingRef} className="still-figuring">
          <Typewriter text="Still figuring out the rest..." trigger={typingInView} />
        </p>
      </div>
    </section>
  );
}
