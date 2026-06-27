import { useReveal } from "../hooks/useAnimations";
import "./Process.css";
import { process } from "../data/content";

export default function Process() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section id="process" className="process">
      <div className="wrap">
        <div ref={headRef} className={`reveal ${headVisible ? "is-visible" : ""}`}>
          <span className="eyebrow">How I work</span>
          <h2 className="section-title">A clear, measurable process</h2>
        </div>

        <div ref={gridRef} className={`process__steps reveal-stagger ${gridVisible ? "is-visible" : ""}`}>
          {process.map((p, i) => (
            <div className="pstep" key={p.step} style={{ "--i": i }}>
              <span className="pstep__n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="pstep__title">{p.step}</h3>
              <p className="pstep__desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
