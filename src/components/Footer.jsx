import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/personalData";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p className="footer-wordmark" aria-hidden="true">
          shahriyor<span>.</span>
        </p>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <p>Thoughtfully built. From Tashkent.</p>
          <a href="#home">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
