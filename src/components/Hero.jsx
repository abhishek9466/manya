export default function Hero({ onReveal }) {
  return (
    <section className="hero">
      <div className="hero-badge">
        <span>✨</span>
        <span>a tiny corner of the internet</span>
      </div>

      <h1 className="hero-title">Hey Manya 🌸</h1>

      <p className="hero-subtitle">I made you a tiny corner of the internet.</p>

      <p className="hero-hint">
        Because apparently normal texts weren&apos;t enough anymore.&nbsp;😂
      </p>

      <div className="hero-btn-wrap">
        <button className="btn btn-primary btn-pulse" onClick={onReveal}>
          Okay, show me 👀
        </button>
      </div>

      <p className="hero-scroll-hint" aria-hidden="true">scroll down ↓</p>
    </section>
  );
}
