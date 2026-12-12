import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { projects } from "../../data/personalData";
import { Reveal, SectionHeader, Tilt } from "../ui";

const stories = {
  3: {
    category: "AI / SALES AUTOMATION",
    headline: "A sales team that never clocks out.",
    problem:
      "Sales opportunities arrive around the clock. Manual qualification and follow-ups make every lead harder to manage.",
    solution:
      "An AI voice agent connects lead qualification, calendar booking, CRM, and automated follow-ups in one sales workflow.",
    focus: "AI-powered product development",
    features: [
      "24/7 voice agent",
      "Lead qualification",
      "Automated follow-ups",
    ],
    color: "#b8d99d",
  },
  1: {
    category: "SAAS / EDUCATION OPERATIONS",
    headline: "One workspace. An entire learning center.",
    problem:
      "Attendance, payments, schedules, and leads are often scattered across separate tools.",
    solution:
      "A unified LMS and CRM gives education teams a shared dashboard, with payment tracking and Telegram notifications.",
    focus: "Full-stack application development",
    features: ["LMS & CRM", "Payment tracking", "Telegram notifications"],
    color: "#a3c9e8",
  },
  2: {
    category: "EDTECH / LEARNING PLATFORM",
    headline: "A clearer path from curiosity to learning.",
    problem:
      "Learners need to discover courses, compare plans, and connect with the right teachers in one place.",
    solution:
      "A learning platform for Parvoz Academy brings courses, online tests, teacher profiles, and consultations together.",
    focus: "Full-stack application development",
    features: [
      "Course discovery",
      "Online assessments",
      "Consultation requests",
    ],
    color: "#c9b5e7",
  },
};
function FeaturedProject({ project, index }) {
  const story = stories[project.id];
  return (
    <Reveal className="case-study">
      <article style={{ "--project-accent": story.color }}>
        <div className="case-topline">
          <span>
            0{index + 1} / {story.category}
          </span>
          <span>SELECTED PROJECT</span>
        </div>
        <div className="case-layout">
          <div className="case-copy">
            <h3>{project.title}</h3>
            <p className="case-headline">{story.headline}</p>
            <p className="case-description">{project.description}</p>
            <div className="tech-chips">
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <a
              className="text-link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore live project <ArrowUpRight size={17} />
            </a>
          </div>
          <Tilt className="case-preview">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live`}
            >
              <div className="browser-bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <span>{new URL(project.url).hostname}</span>
                <ArrowUpRight size={13} />
              </div>
              <div className="case-image">
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  loading="lazy"
                  decoding="async"
                  width="1440"
                  height="900"
                />
              </div>
              <div className="preview-bottom">
                <span>PRODUCT IN FOCUS</span>
                <ArrowUpRight size={19} />
              </div>
            </a>
          </Tilt>
        </div>
        <details className="case-details">
          <summary>
            Inside the project <Plus size={16} />
          </summary>
          <div className="case-details-grid">
            <div>
              <h4>The challenge</h4>
              <p>{story.problem}</p>
            </div>
            <div>
              <h4>The solution</h4>
              <p>{story.solution}</p>
            </div>
            <div>
              <h4>My focus</h4>
              <p>{story.focus}</p>
              <ul>
                {story.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source ↗
                </a>
              )}
            </div>
          </div>
        </details>
      </article>
    </Reveal>
  );
}
export default function Work() {
  const [showAll, setShowAll] = useState(false);
  const featured = [projects[2], projects[0], projects[1]];
  const rest = projects.filter((p) => !stories[p.id]);
  return (
    <section id="portfolio" className="section-space">
      <div className="shell">
        <SectionHeader
          index="01"
          label="Portfolio"
          title="Selected projects."
          aside="A few projects I’ve worked on, from AI tools to education platforms."
        />
        <div className="case-list">
          {featured.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} />
          ))}
        </div>
        <div className="project-archive">
          <div className="archive-heading">
            <h3>More projects</h3>
            <span className="eyebrow">{rest.length} PROJECTS</span>
          </div>
          <div id="archive-list" className="archive-grid">
            {(showAll ? rest : rest.slice(0, 3)).map((p, i) => {
              const live = p.liveStatus !== "unavailable";
              const Wrapper = live ? "a" : "article";
              return (
                <Wrapper
                  key={p.id}
                  className="archive-item"
                  {...(live
                    ? {
                        href: p.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                >
                  <div className="archive-image">
                    <img
                      src={p.image}
                      alt={`${p.title} website preview`}
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="400"
                    />
                  </div>
                  <div className="archive-title">
                    <span className="eyebrow">
                      {String(i + 4).padStart(2, "0")}
                    </span>
                    <h4>{p.title}</h4>
                    {live ? (
                      <ArrowUpRight size={18} />
                    ) : (
                      <span className="archive-status">Preview only</span>
                    )}
                  </div>
                  <p>{p.description}</p>
                  <span className="archive-tech">
                    {p.technologies.slice(0, 3).join(" / ")}
                  </span>
                </Wrapper>
              );
            })}
          </div>
          <button
            className="archive-toggle"
            aria-expanded={showAll}
            aria-controls="archive-list"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll
              ? "Show fewer projects"
              : `View all ${projects.length} projects`}
            {showAll ? <Minus size={16} /> : <Plus size={16} />}
          </button>
        </div>
      </div>
    </section>
  );
}
