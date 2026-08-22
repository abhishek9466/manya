import { useInView } from '../hooks/useInView';

export default function DidntExpect() {
  const [headRef, headInView] = useInView(0.25);
  const [quoteRef, quoteInView] = useInView(0.3);
  const [easyRef, easyInView] = useInView(0.4);

  return (
    <section className="didnt-expect-section">
      <div className="de-glow" aria-hidden="true" />
      <div className="section-inner">
        <div ref={headRef} className={`de-heading fade-up ${headInView ? 'visible' : ''}`}>
          <h2 className="heading-script heading-md">One thing I didn&apos;t expect...</h2>
        </div>

        <div ref={quoteRef} className={`fade-up ${quoteInView ? 'visible' : ''}`}>
          <p className="de-quote">
            Meeting you for the first time somehow didn&apos;t feel like meeting you for
            the first time.
          </p>
          <div className="de-pause" aria-hidden="true" />
        </div>

        <div ref={easyRef} className={`fade-up ${easyInView ? 'visible' : ''}`}>
          <p className="de-easy">It just felt&hellip; easy.</p>
        </div>
      </div>
    </section>
  );
}
