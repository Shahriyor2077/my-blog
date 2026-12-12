import { education, awards, workExperience } from "../../data/personalData";
import { Reveal, SectionHeader, Accent } from "../ui";

export default function About() {
  return (
    <>
      <section id="about" className="section-space about-section">
        <div className="shell">
          <SectionHeader index="02" label="About" title="About me." />
          <Reveal className="about-copy about-copy-simple">
            <p className="about-statement">
              I like turning complex problems into things that{" "}
              <span>feel simple.</span>
            </p>
            <p>
              I’m Shahriyor, a full-stack engineer based in Tashkent. At
              WebGrade, I build and maintain web applications with design and
              backend teams.
            </p>
            <p>
              I work across React and Next.js interfaces, NestJS and Express
              APIs, and the databases behind them. I focus on making products
              clear to use and reliable to maintain.
            </p>
          </Reveal>
        </div>
      </section>
      <section id="experience" className="section-space experience-section">
        <div className="shell">
          <SectionHeader
            index="03"
            label="Experience & education"
            title={
              <>
                <span>Work.</span>
                <br />
                <Accent>Education.</Accent>
              </>
            }
            aside="Professional experience, technical training, and academic grants."
          />
          {workExperience.map((job) => (
            <Reveal key={job.id} className="experience-row">
              <div>
                <p className="eyebrow">{job.duration}</p>
                <span className="experience-location">{job.location}</span>
              </div>
              <div>
                <h3>{job.position}</h3>
                <p className="experience-company">
                  {job.company} <span>/ {job.type}</span>
                </p>
                <p className="experience-description">{job.description}</p>
                <ul className="experience-points">
                  {job.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <div className="tech-chips">
                  {job.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
          <div className="foundations">
            <div>
              <h3>Education</h3>
              {education.map((e) => (
                <div key={e.id} className="foundation-row">
                  <div>
                    <h4>{e.program}</h4>
                    <p>{e.institution}</p>
                  </div>
                  <span>{e.duration}</span>
                </div>
              ))}
            </div>
            <div>
              <h3>Recognition</h3>
              {awards.map((a) => (
                <div key={a.id} className="foundation-row">
                  <div>
                    <h4>{a.title}</h4>
                    <p>{a.issuer}</p>
                  </div>
                  <span>{a.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
