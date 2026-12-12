import { processSteps } from "../../data/personalData";
import { Reveal, SectionHeader, Accent } from "../ui";
export default function Process() {
  return (
    <section id="process" className="section-space process-section">
      <div className="shell">
        <SectionHeader
          index="06"
          label="How we get there"
          title={
            <>
              Clarity first.
              <br />
              <Accent>Good work follows.</Accent>
            </>
          }
          aside="A shared direction, visible progress, and a product we can both stand behind."
        />
        <div className="process-grid">
          {processSteps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.06}>
              <div className="process-step">
                <span>0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
