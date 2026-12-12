import { Asterisk } from "lucide-react";
export default function Marquee() {
  const items = [
    "AI ENGINEERING",
    "FULL-STACK DEVELOPMENT",
    "IDEAS INTO REALITY",
  ];
  return (
    <div
      className="kinetic-ticker"
      aria-label="AI engineering, full-stack development, ideas into reality"
    >
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-half" key={copy}>
            {items.map((item) => (
              <span key={item}>
                {item}
                <Asterisk size={32} strokeWidth={1.3} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
