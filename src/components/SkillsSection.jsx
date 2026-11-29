import SectionHeading from "./SectionHeading";

export default function SkillsSection({ items, title }) {
  return (
    <section data-section="skills" aria-labelledby="skills">
      <SectionHeading id="skills" title={title} />
      <div className="skill-grid">
        {items.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <p className="tool-line">{item.tools}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
