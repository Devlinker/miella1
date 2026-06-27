import { useReveal } from "../hooks/useAnimations";
import "./Services.css";
import { services, tools } from "../data/content";

export default function Services() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();
  const [toolsRef, toolsVisible] = useReveal();

  return (
    <section id="services" className="services">
      <div className="wrap">
        <div ref={headRef} className={`reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow">What I do</span>
          <h2 className="section-title">Services</h2>
          <p className="section-sub">Every engagement is data-led. Here's where I focus.</p>
        </div>

        <div ref={gridRef} className={`services__grid reveal-stagger ${gridVisible ? "is-visible" : ""}`}>
          {services.map((s, i) => (
            <article className="svc" key={s.id} style={{ "--i": i }}>
              <span className="svc__id">{s.id}</span>
              <div className="svc__body">
                <h3 className="svc__title">{s.title}</h3>
                <p className="svc__desc">{s.desc}</p>
                <ul className="svc__points">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div ref={toolsRef} className={`services__tools reveal ${toolsVisible ? "is-visible" : ""}`}>
          <span className="services__tools-label">Tools &amp; platforms</span>
          <div className="marquee">
            <div className="marquee__track">
              {[...tools, ...tools].map((t, i) => (
                <span className="marquee__item" key={i}>
                  <span className="marquee__dot" />{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
