import { ArrowUpRight, Download } from "lucide-react";
import { personalInfo, projects, workExperience } from "../../data/personalData";

export default function Hero() {
  const featuredProject = projects.find((project) => project.id === 3);
  const currentRole = workExperience[0];

  return (
    <section id="home" className="portfolio-hero">
      <div className="shell portfolio-hero-grid">
        <div className="portfolio-hero-copy">
          <p className="eyebrow portfolio-hero-kicker">
            Full-stack engineer · AI products
          </p>
          <h1>
            Shahriyor
            <span>Zaripov.</span>
          </h1>
          <p className="portfolio-hero-role">
            Building useful web products from interface to backend.
          </p>
          <p className="portfolio-hero-summary">
            I’m based in Tashkent and work across React, Next.js, Node.js, and
            NestJS. I turn product ideas into clear, dependable applications.
          </p>
          <div className="portfolio-hero-actions">
            <a href="#portfolio" className="button-primary">
              View my work <ArrowUpRight size={18} />
            </a>
            <a href={personalInfo.resume} download className="text-link">
              Download CV <Download size={16} />
            </a>
          </div>
          <div className="portfolio-hero-facts">
            <div>
              <span className="eyebrow">CURRENT ROLE</span>
              <strong>{currentRole.position}</strong>
              <span>{currentRole.company} · {currentRole.duration}</span>
            </div>
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <strong>{projects.length} projects</strong>
              <span>Products, platforms & experiments</span>
            </div>
          </div>
        </div>

        <a
          className="portfolio-featured-project"
          href={featuredProject.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${featuredProject.title}, AI sales platform`}
        >
          <img
            src={featuredProject.image}
            alt={`${featuredProject.title} project preview`}
            width="1440"
            height="900"
            fetchPriority="high"
          />
          <div className="portfolio-featured-caption">
            <span className="eyebrow">FEATURED PROJECT · AI SALES PLATFORM</span>
            <span className="portfolio-featured-title">
              {featuredProject.title} <ArrowUpRight size={19} />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
