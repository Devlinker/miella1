import { useReveal, useCountUp } from "../hooks/useAnimations";
import "./Work.css";
import { projects } from "../data/content";

function Metric({ v, k, start }) {
  const display = useCountUp(v, start);
  return (
    <div className="metric">
      <span className="metric__v">{display}</span>
      <span className="metric__k">{k}</span>
    </div>
  );
}

function Card({ p, index }) {
  const [ref, visible] = useReveal();
  return (
    <article
      ref={ref}
      className={`card reveal ${visible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="card__top">
        <span className="card__sector">{p.sector}</span>
      </div>
      <h3 className="card__title">{p.title}</h3>
      <p className="card__summary">{p.summary}</p>
      <div className="card__metrics">
        {p.metrics.map((m) => (
          <Metric key={m.k} v={m.v} k={m.k} start={visible} />
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  const [headRef, headVisible] = useReveal();
  return (
    <section id="work" className="work">
      <div className="wrap">
        <div ref={headRef} className={`reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">Case studies & results</h2>
          <p className="section-sub">Real engagements with outcomes that mattered to the business.</p>
        </div>

        <div className="work__grid">
          {projects.map((p, i) => (
            <Card key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
