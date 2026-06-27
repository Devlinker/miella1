import { useReveal, useCountUp } from "../hooks/useAnimations";
import "./Hero.css";
import { profile, stats } from "../data/content";

function Stat({ value, label, start, delay }) {
  const display = useCountUp(value, start);
  return (
    <div className="hstat" style={{ "--i": delay }}>
      <span className="hstat__v">{display}</span>
      <span className="hstat__l">{label}</span>
    </div>
  );
}

/* Animated "organic traffic" growth chart */
function TrafficGraph() {
  // rising line: x 0..300, y inverted (higher = better)
  const line = "M0,150 L40,140 L80,148 L120,120 L160,124 L200,86 L240,70 L280,40 L300,24";
  const area = `${line} L300,180 L0,180 Z`;
  const bars = [60, 78, 70, 96, 108, 132, 150, 168];

  return (
    <div className="graph" aria-hidden="true">
      <div className="graph__head">
        <span className="graph__title">Organic traffic</span>
        <span className="graph__chip">+312% <span className="graph__arrow">▲</span></span>
      </div>

      <svg className="graph__svg" viewBox="0 0 300 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>

        {/* gridlines */}
        {[36, 72, 108, 144].map((y) => (
          <line key={y} x1="0" y1={y} x2="300" y2={y} className="graph__grid" />
        ))}

        {/* faint volume bars */}
        {bars.map((h, i) => (
          <rect
            key={i}
            className="graph__bar"
            x={i * 38 + 6}
            y={180 - h}
            width="22"
            height={h}
            rx="3"
            style={{ "--bd": `${0.6 + i * 0.08}s` }}
          />
        ))}

        <path className="graph__area" d={area} fill="url(#areaFill)" />
        <path className="graph__line" d={line} />
        <circle className="graph__dot" cx="300" cy="24" r="5" />
      </svg>

      <div className="graph__foot">
        <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Now</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [statsRef, statsVisible] = useReveal({ threshold: 0.4 });

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="wrap hero__inner">
        <div className="hero__layout">
          <div className="hero__copy">
            <span className="hero__badge">
              <span className="hero__badge-dot" /> Available for new projects
            </span>

            <h1 className="hero__title">
              {profile.tagline.split(" ").map((w, i) => (
                <span key={i} className="hero__word" style={{ "--d": `${0.25 + i * 0.05}s` }}>
                  {w}&nbsp;
                </span>
              ))}
            </h1>

            <p className="hero__blurb">{profile.blurb}</p>

            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">View work</a>
              <a className="btn btn--ghost" href="#contact">Request a free audit</a>
            </div>
          </div>

          <div className="hero__graph-wrap">
            <TrafficGraph />
          </div>
        </div>

        <div className={`hero__stats reveal-stagger ${statsVisible ? "is-visible" : ""}`} ref={statsRef}>
          {stats.map((s, i) => (
            <Stat key={s.label} value={s.value} label={s.label} start={statsVisible} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
