import { skills } from "../../data/personalData";
import { SectionHeader } from "../ui";

const categoryNames = {
  "Programming Languages": "Languages",
  Frontend: "Frontend",
  "Backend & Databases": "Backend & data",
  "Tools & Others": "Tools",
};

export default function Toolbox() {
  return (
    <section id="skills" className="section-space stack-section">
      <div className="shell">
        <SectionHeader
          index="04"
          label="Skills"
          title="Tools I use."
          aside="A practical stack for building and shipping web applications."
        />
        <div className="skills-groups">
          {skills.technicalSkills.map((category) => (
            <section className="skills-group" key={category.category}>
              <h3>{categoryNames[category.category] ?? category.category}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
