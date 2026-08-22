import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function EyeContactReport() {
  const [ref, inView] = useInView(0.2);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setAnimateBars(true), 500);
      return () => clearTimeout(t);
    }
  }, [inView]);

  return (
    <section className="eye-section">
      <div className="section-inner">
        <div ref={ref} className={`fade-up ${inView ? 'visible' : ''}`}>
          <h2
            className="heading-script heading-md"
            style={{ textAlign: 'center', marginBottom: 32 }}
          >
            👀 Eye Contact Report
          </h2>

          <div className="report-card">
            <div className="report-head">
              <h3>Official Performance Review</h3>
              <small>Unofficial. Unscientific. Very accurate.</small>
            </div>

            <div className="report-body">
              <div className="report-row">
                <span className="report-label">Manya</span>
                <span className="report-score">10/10 ✨</span>
              </div>
              <div className="report-row">
                <span className="report-label">Me</span>
                <span className="report-score">Needs improvement 😂</span>
              </div>

              <p className="report-sub-title">Next Meeting Target 📈</p>

              <div className="progress-wrap">
                <div className="progress-meta">
                  <span className="progress-name">Manya&apos;s eye contact</span>
                  <span className="progress-val">100%</span>
                </div>
                <div className="prog-bg">
                  <div
                    className="prog-fill pink"
                    style={{ width: animateBars ? '100%' : '0%' }}
                  />
                </div>
              </div>

              <div className="progress-wrap">
                <div className="progress-meta">
                  <span className="progress-name">My eye contact</span>
                  <span className="progress-val">{animateBars ? '42%' : '0%'}</span>
                </div>
                <div className="prog-bg">
                  <div
                    className="prog-fill peach"
                    style={{ width: animateBars ? '42%' : '0%' }}
                  />
                </div>
              </div>
            </div>

            <div className="report-foot">
              Improvement plan already in progress. Results expected: soon. 😂
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
