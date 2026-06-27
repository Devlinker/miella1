import { useState } from "react";
import { useReveal } from "../hooks/useAnimations";
import "./Contact.css";
import { profile } from "../data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", site: "", message: "" });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const [copyRef, copyVisible] = useReveal();
  const [formRef, formVisible] = useReveal();

  const handleSubmit = () => {
    const subject = encodeURIComponent(`SEO audit request — ${form.name || "New lead"}`);
    const body = encodeURIComponent(`Name: ${form.name}\nWebsite: ${form.site}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact__inner">
        <div className={`contact__copy reveal ${copyVisible ? "is-visible" : ""}`} ref={copyRef}>
          <span className="eyebrow">Let's talk</span>
          <h2 className="section-title">Want to know what's holding your rankings back?</h2>
          <p className="section-sub">
            Send me your site and I'll reply with three quick wins — free, no strings.
          </p>
          <div className="contact__links">
            <a href={`mailto:${profile.email}`} className="contact__email">{profile.email}</a>
            <div className="contact__socials">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div className={`contact__form reveal ${formVisible ? "is-visible" : ""}`} ref={formRef} style={{ transitionDelay: "120ms" }}>
          <div className="field">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" value={form.name} onChange={update("name")} placeholder="Jane Doe" />
          </div>
          <div className="field">
            <label htmlFor="c-site">Website</label>
            <input id="c-site" value={form.site} onChange={update("site")} placeholder="https://example.com" />
          </div>
          <div className="field">
            <label htmlFor="c-msg">What do you need?</label>
            <textarea id="c-msg" rows={4} value={form.message} onChange={update("message")}
              placeholder="We're stuck on page 2 for our main keywords…" />
          </div>
          <button className="btn btn--solid contact__send" onClick={handleSubmit}>Send request</button>
        </div>
      </div>
    </section>
  );
}
