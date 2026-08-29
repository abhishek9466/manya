import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

const PETALS = [
  { top: '12%', left: '8%', delay: '0s', duration: '14s', symbol: '✦' },
  { top: '26%', left: '86%', delay: '1.2s', duration: '16s', symbol: '🌸' },
  { top: '48%', left: '10%', delay: '2.1s', duration: '15s', symbol: '✦' },
  { top: '62%', left: '88%', delay: '0.8s', duration: '18s', symbol: '❀' },
  { top: '80%', left: '18%', delay: '1.8s', duration: '17s', symbol: '🌸' },
  { top: '88%', left: '78%', delay: '2.6s', duration: '14s', symbol: '✦' },
];

const TIMELINE_EVENTS = [
  { emoji: '🍰', title: 'Desserts being extremely important to you.', note: 'This was established very early and very clearly.' },
  { emoji: '🍕', title: 'Your taste buds having ridiculously high standards.', note: 'A truly demanding customer profile.' },
  { emoji: '📞', title: 'Our first proper call.', note: 'Somewhere around there, this all started feeling more real.' },
  { emoji: '😅', title: 'Me being nervous to ask you out.', note: 'Very calm on the outside. Allegedly.' },
  { emoji: '🌸', title: 'You actually saying yes.', note: 'Still a strong moment, to be honest.' },
  { emoji: '✨', title: 'Our first meeting somehow not feeling like a first meeting at all.', note: 'Which was suspiciously convenient.' },
  { emoji: '👀', title: 'You complaining that I did not look into your eyes enough.', note: 'Official feedback was received.' },
  { emoji: '🚨', title: 'You declaring yourself a "bhot khatarnak ladiz."', note: 'An important warning label.' },
  { emoji: '😂', title: 'Me discovering that you forget things constantly.', note: 'Hence the need for permanent documentation.' },
];

const NOTICE_LINES = [
  'Your smile.',
  'Your expressions when you are talking about something you actually care about.',
  'The way you get excited about food.',
  'Your very serious dessert standards. 😂',
  'The way you can be sweet and khatarnak within approximately five minutes.',
  'The things you somehow manage to forget.',
  'The little expressions you probably do not even realise you are making.',
];

const REAL_LINES = [
  'Talking to you.',
  'Seeing you.',
  'Laughing at stupid things.',
  'Listening to your stories.',
  'Learning your little habits.',
  'And slowly getting to know the person behind all the khatarnak-ladiz warnings. 😂',
];

const MEANING_LINES = [
  'I like having you around.',
  'I like talking to you.',
  'I like seeing that smile in person.',
  'I like discovering new things about you.',
  'And I genuinely enjoy whatever this little thing between us is becoming.',
];

const REPORT_ROWS = [
  ['Smile', '11/10'],
  ['Cuteness', 'Testing equipment failed.'],
  ['Dessert standards', 'Extremely demanding.'],
  ['Pizza standards', 'Also concerning.'],
  ['Memory', 'Questionable. 😂'],
  ['Khatarnak level', 'Still under investigation.'],
  ['Ability to make me overthink', '100/10'],
  ['Ability to make an ordinary day interesting', 'Also 100/10'],
  ['Ability to make me travel just to see her', 'Suspiciously high. 😂'],
];

function ScrollReveal({ children, className = '', threshold = 0.18 }) {
  const [ref, inView] = useInView(threshold);

  return (
    <div ref={ref} className={`reveal ${inView ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

function AmbientPetals() {
  return (
    <div className="ambient-petals" aria-hidden="true">
      {PETALS.map((petal) => (
        <span
          key={`${petal.top}-${petal.left}`}
          className="ambient-petal"
          style={{
            top: petal.top,
            left: petal.left,
            '--petal-delay': petal.delay,
            '--petal-duration': petal.duration,
          }}
        >
          {petal.symbol}
        </span>
      ))}
    </div>
  );
}

function Chapter({ id, eyebrow, title, className = '', children }) {
  return (
    <section id={id} className={`chapter ${className}`}>
      <div className="chapter-shell">
        <ScrollReveal className="chapter-intro">
          <p className="chapter-eyebrow">{eyebrow}</p>
          <h2 className="chapter-title">{title}</h2>
        </ScrollReveal>
        {children}
      </div>
    </section>
  );
}

function PromisePot() {
  return (
    <div className="promise-pot" aria-hidden="true">
      <div className="pot-lid" />
      <div className="pot-body" />
      <span className="pot-flower">🌸</span>
      <span className="pot-steam steam-left">~</span>
      <span className="pot-steam steam-right">~</span>
    </div>
  );
}

export default function ManyaRedesign() {
  const [reportOpen, setReportOpen] = useState(false);
  const [promiseOpen, setPromiseOpen] = useState(false);
  const [promiseBurst, setPromiseBurst] = useState(false);

  useEffect(() => {
    if (!promiseBurst) return undefined;
    const timeoutId = setTimeout(() => setPromiseBurst(false), 2200);
    return () => clearTimeout(timeoutId);
  }, [promiseBurst]);

  const scrollToStory = () => {
    document.getElementById('chapter-1')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePromise = () => {
    setPromiseOpen(true);
    setPromiseBurst(true);
  };

  return (
    <div className="manya-v2">
      <AmbientPetals />

      <header className="intro-screen">
        <div className="intro-frame">
          <p className="intro-line intro-line-1">Hey, Kuchu Puchu 🌸</p>
          <p className="intro-line intro-line-2">Remember that little website I made for you?</p>
          <p className="intro-line intro-line-3">Well... apparently it needed an update.</p>
          <p className="intro-line intro-line-4">A lot has happened since then.</p>
          <p className="intro-line intro-line-5">And I&apos;ve noticed a lot more about you too.</p>

          <button className="story-button" onClick={scrollToStory}>
            Come see 👀
          </button>
        </div>
      </header>

      <main>
        <Chapter id="chapter-1" eyebrow="Chapter 1" title="It&apos;s funny how this started..." className="chapter-timeline">
          <div className="timeline-list">
            {TIMELINE_EVENTS.map((event, index) => (
              <ScrollReveal key={event.title} className="timeline-item" threshold={0.12}>
                <div className="timeline-mark">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="timeline-card">
                  <p className="timeline-emoji">{event.emoji}</p>
                  <h3>{event.title}</h3>
                  <p>{event.note}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="name-switch" threshold={0.25}>
            <p className="crossed-name">Devi Ji</p>
            <div className="name-switch-arrow">↓</div>
            <p className="new-name-display">Kuchu Puchu 🌸</p>
          </ScrollReveal>

          <ScrollReveal className="chapter-close" threshold={0.25}>
            <p>Somewhere along the way, all these random little things became memories I actually really like.</p>
          </ScrollReveal>
        </Chapter>

        <Chapter id="chapter-2" eyebrow="Chapter 2" title="Things I notice but don&apos;t always say..." className="chapter-notes">
          <div className="notes-grid">
            {NOTICE_LINES.map((line, index) => (
              <ScrollReveal key={line} className="note-card" threshold={0.1}>
                <span className="note-number">0{index + 1}</span>
                <p>{line}</p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="kept-note" threshold={0.2}>
            <p>And quite a few other things I&apos;m keeping to myself for now. 👀</p>
            <span>I notice more than I say.</span>
          </ScrollReveal>
        </Chapter>

        <Chapter id="chapter-3" eyebrow="Chapter 3" title="One thing still surprises me..." className="chapter-calm">
          <ScrollReveal className="calm-copy" threshold={0.15}>
            <p>I&apos;m naturally a pretty calm person.</p>
            <p>I usually stay in my own world and don&apos;t express everything I&apos;m thinking.</p>
            <p>And somehow, with you, I&apos;ve started expressing myself a little more.</p>
            <p>Sometimes maybe a little TOO much. 😂</p>
            <p>You never asked me to change anything.</p>
            <p>I just realised that maybe saying what I feel sometimes isn&apos;t such a bad thing.</p>
            <p className="pause-line">So if I occasionally overthink...</p>
            <p className="playful-blame">We&apos;re blaming Kuchu Puchu. 😂</p>
          </ScrollReveal>
        </Chapter>

        <Chapter id="chapter-4" eyebrow="Chapter 4" title="Official Kuchu Puchu Assessment" className="chapter-report">
          <ScrollReveal className="report-card" threshold={0.12}>
            <div className="report-grid">
              {REPORT_ROWS.map(([label, value]) => (
                <div key={label} className="report-row">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="report-result-block">
              <p className="report-overall">Overall assessment:</p>
              {!reportOpen && (
                <button className="story-button story-button-secondary" onClick={() => setReportOpen(true)}>
                  Show result 👀
                </button>
              )}
              {reportOpen && <p className="report-result">Someone I&apos;ve become very, very fond of. 🌸</p>}
            </div>
          </ScrollReveal>
        </Chapter>

        <Chapter id="chapter-5" eyebrow="Chapter 5" title="Okay... jokes apart for a minute." className="chapter-real">
          <ScrollReveal className="real-intro" threshold={0.16}>
            <p>I don&apos;t really know when it happened.</p>
            <p>There wasn&apos;t one big moment.</p>
            <p>It was probably all the small ones.</p>
          </ScrollReveal>

          <div className="real-lines">
            {REAL_LINES.map((line) => (
              <ScrollReveal key={line} className="real-line" threshold={0.14}>
                <p>{line}</p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="real-close" threshold={0.2}>
            <p>Somewhere between all of that, you became someone I genuinely look forward to seeing.</p>
            <p>And someone whose presence has started meaning a little more to me than I expected.</p>
          </ScrollReveal>
        </Chapter>

        <Chapter id="chapter-6" eyebrow="Chapter 6" title="If I had to explain it..." className="chapter-meaning">
          <div className="meaning-panel">
            {MEANING_LINES.map((line) => (
              <ScrollReveal key={line} className="meaning-line" threshold={0.12}>
                <p>{line}</p>
              </ScrollReveal>
            ))}

            <ScrollReveal className="meaning-close" threshold={0.2}>
              <p>I don&apos;t need to give it a big name.</p>
              <p>I&apos;m just happy it&apos;s happening. 🌸</p>
            </ScrollReveal>
          </div>
        </Chapter>

        <Chapter id="chapter-7" eyebrow="Chapter 7" title="Anyway... enough feelings. 😂" className="chapter-monday">
          <ScrollReveal className="monday-lead" threshold={0.16}>
            <p>We have a more serious problem approaching.</p>
            <h3 className="monday-shout">MONDAY. 👀</h3>
            <div className="cooking-pot-scene" aria-hidden="true">
              <div className="pot-lid" />
              <div className="pot-body" />
              <span className="pot-bubble bubble-one">•</span>
              <span className="pot-bubble bubble-two">•</span>
              <span className="pot-bubble bubble-three">•</span>
            </div>
            <p>Apparently I&apos;ve agreed to cook for Kuchu Puchu.</p>
            <p className="soft-joke">A questionable decision for both parties. 😂</p>
          </ScrollReveal>

          <ScrollReveal className="warning-box" threshold={0.12}>
            <p className="warning-title">⚠ Important Food Safety Notice</p>
            <div className="warning-grid">
              <span>Chef:</span>
              <strong>Abhishek</strong>
              <span>Experience:</span>
              <strong>Let&apos;s not discuss that.</strong>
              <span>Confidence:</span>
              <strong>Suspiciously high.</strong>
              <span>Customer:</span>
              <strong>Kuchu Puchu</strong>
              <span>Customer&apos;s food standards:</span>
              <strong>Unfortunately very high.</strong>
              <span>Probability of chef being judged:</span>
              <strong>100%</strong>
            </div>
          </ScrollReveal>

          <ScrollReveal className="monday-copy" threshold={0.16}>
            <p>I know you think I&apos;m going to make terrible food. 😂</p>
            <p>But I&apos;m actually going to try.</p>
            <p>Properly.</p>
            <p>Because if I&apos;m cooking for you...</p>
            <p className="flower-line">I want it to be good. 🌸</p>
            <p>Actually, not just good.</p>
            <p>Good enough to satisfy those ridiculously demanding taste buds. 😂</p>
          </ScrollReveal>

          <ScrollReveal className="menu-card" threshold={0.12}>
            <p className="menu-overline">Monday Menu Teaser</p>
            <h3>Kuchu Puchu&apos;s Monday Dinner</h3>
            <div className="menu-rows">
              <div className="menu-row"><span>Starter:</span><strong className="blurred">Classified 🔒</strong></div>
              <div className="menu-row"><span>Main:</span><strong className="blurred">Classified 🔒</strong></div>
              <div className="menu-row"><span>Dessert:</span><strong>Obviously mandatory.</strong></div>
            </div>
            <p>Chef refuses to reveal further information.</p>
            <p>Please arrive with reasonable expectations. 😂</p>
            <span className="handwritten-footer">Although I&apos;ll secretly be trying very hard to impress you.</span>
          </ScrollReveal>
        </Chapter>

        <section className="chapter chapter-final">
          <div className="chapter-shell">
            <ScrollReveal className="chapter-intro" threshold={0.18}>
              <p className="chapter-eyebrow">Final Section</p>
              <h2 className="chapter-title">So yeah...</h2>
            </ScrollReveal>

            <ScrollReveal className="final-copy" threshold={0.14}>
              <p>This website started as a silly little surprise.</p>
              <p>And somehow it keeps getting longer.</p>
              <p>I wonder why. 👀</p>
              <p>For now, just keep being Kuchu Puchu.</p>
              <p>Keep smiling.</p>
              <p>Keep forgetting things. 😂</p>
              <p>Keep having impossible food standards.</p>
              <p>And I&apos;ll keep collecting little things to add here. 🌸</p>
            </ScrollReveal>

            <ScrollReveal className="sign-off" threshold={0.22}>
              <p>See you Monday, Kuchu Puchu.</p>
              <p>Come hungry.</p>
              <p>I&apos;ll handle the rest. 👨‍🍳😂</p>
            </ScrollReveal>

            <div className={`promise-block ${promiseOpen ? 'open' : ''}`}>
              <button className="story-button" onClick={handlePromise}>
                Chef&apos;s Promise 👀
              </button>

              {promiseOpen && (
                <div className="promise-reveal">
                  <p>I might joke about making terrible food...</p>
                  <p>but I&apos;m genuinely going to make something good for you. 🌸</p>
                  <p>No pressure on the chef though. 😂</p>
                  <PromisePot />
                </div>
              )}

              {promiseBurst && <div className="promise-burst" aria-hidden="true"><span>🌸</span><span>✦</span><span>❀</span></div>}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}