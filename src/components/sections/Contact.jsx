import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { personalInfo, socialLinks } from "../../data/personalData";
import { Reveal, Accent } from "../ui";

const topics = [
  "Job opportunity",
  "Project collaboration",
  "Other",
];
export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setNotice(
        `Copy isn't available here. Email me at ${personalInfo.email}.`,
      );
    }
  };
  const prepareEmail = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Hi Shahriyor,\n\n${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
    setNotice(
      "Your email draft is ready to open in your mail app. Send it there to start the conversation. No mail app? Use the email address or Telegram link here.",
    );
  };
  return (
    <section id="contact" className="section-space contact-section">
      <div className="contact-orbits" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow section-label">
            <span>05</span> / CONTACT
          </p>
          <h2 className="contact-title">
            Let’s <Accent>talk.</Accent>
            <ArrowUpRight aria-hidden="true" />
          </h2>
        </Reveal>
        <div className="contact-layout">
          <Reveal className="contact-copy">
            <p>
              For job opportunities, project work, or a question, send me a
              message or connect with me below.
            </p>
            <div className="contact-email">
              <span className="eyebrow">DROP ME A LINE</span>
              <div>
                <a href={`mailto:${personalInfo.email}`}>
                  {personalInfo.email}
                </a>
                <button
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
              <span className="sr-only" role="status">
                {copied ? "Email address copied" : ""}
              </span>
            </div>
            <div className="contact-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            <a
              className="contact-phone"
              href={`tel:${personalInfo.phone.replace(/[^\d+]/g, "")}`}
            >
              {personalInfo.phone}
            </a>
            <p className="contact-availability">
              <span className="status-dot" /> Happy to hear about roles and projects.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <form className="contact-form" onSubmit={prepareEmail}>
              <fieldset>
              <legend>This is about…</legend>
                <div className="topic-options">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={topic === t}
                      onClick={() => setTopic(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="How should I call you?"
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    maxLength={150}
                    required
                  />
                </label>
              </div>
              <label>
                Your message
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Write a short message…"
                  minLength={10}
                  maxLength={1500}
                  required
                />
              </label>
              <div className="form-bottom">
                <button className="button-primary" type="submit">
                  Open email draft <ArrowUpRight size={18} />
                </button>
                <span>
                  Opens your email app.
                  <br />
                  You review and send.
                </span>
              </div>
              <p className="form-notice" role="status">
                {notice}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
