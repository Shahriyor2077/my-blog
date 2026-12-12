import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  AudioLines,
  Database,
  Workflow,
} from "lucide-react";
import { Reveal, SectionHeader, Accent } from "../ui";

const systems = [
  {
    title: "Intelligence with a purpose.",
    label: "AI & AUTOMATION",
    icon: AudioLines,
    description:
      "AI becomes useful when it connects to the business. Voice agents that qualify leads, book meetings, and keep the conversation moving.",
    nodes: [
      "Incoming lead",
      "AI voice agent",
      "Qualification",
      "CRM + booking",
    ],
    proof: "In practice: Zektifox",
    url: "https://zektifox.com/",
  },
  {
    title: "The system behind the screen.",
    label: "BACKEND & DATA",
    icon: Database,
    description:
      "APIs, authentication, and data models designed around real workflows. From payment records to role-based access, the details make the product dependable.",
    nodes: ["Client request", "Auth + API", "Business logic", "Database"],
    proof: "In practice: OneRoom",
    url: "https://oneroom.uz/",
  },
  {
    title: "Less busywork. More flow.",
    label: "CONNECTED PRODUCTS",
    icon: Workflow,
    description:
      "Bring separate tasks into one coherent product: learning management, customer relationships, notifications, and the interfaces that make them usable.",
    nodes: ["User action", "Application", "Integration", "Notification"],
    proof: "In practice: Parvoz Academy",
    url: "https://parvozonline.uz/",
  },
];
export default function Services() {
  const [active, setActive] = useState(0);
  const selected = systems[active];
  return (
    <section id="services" className="section-space engineering-section">
      <div className="shell">
        <SectionHeader
          index="02"
          label="Engineering approach"
          title={
            <>
              Beyond the interface.
              <br />
              <Accent>Inside the system.</Accent>
            </>
          }
          aside="The most interesting work happens where product experience, intelligence, and infrastructure meet."
        />
        <div className="engineering-layout">
          <div className="system-options" aria-label="Engineering focus">
            {systems.map((system, i) => (
              <button
                key={system.label}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={active === i ? "selected" : ""}
              >
                <span className="eyebrow">
                  0{i + 1} / {system.label}
                </span>
                <span className="system-option-title">
                  {system.title}
                  <ArrowUpRight size={20} />
                </span>
              </button>
            ))}
          </div>
          <Reveal key={selected.label} className="system-panel">
            <div className="system-panel-top">
              <selected.icon size={25} strokeWidth={1} />
              <span className="eyebrow">SYSTEM MAP / 0{active + 1}</span>
            </div>
            <p className="system-description">{selected.description}</p>
            <ol className="system-flow" aria-label="Illustrative workflow">
              {selected.nodes.map((node, i) => (
                <li key={node}>
                  <span className="flow-number">0{i + 1}</span>
                  <span>{node}</span>
                  {i < 3 && <ArrowRight size={15} />}
                </li>
              ))}
            </ol>
            <p className="diagram-note">ILLUSTRATIVE PRODUCT FLOW</p>
            <a
              href={selected.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {selected.proof}
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
