import "./Footer.css";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="footer__muted">{profile.role} · Built with React</span>
      </div>
    </footer>
  );
}
