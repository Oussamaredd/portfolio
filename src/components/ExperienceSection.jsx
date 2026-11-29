import SectionHeading from "./SectionHeading";

export default function ExperienceSection({ items, title }) {
  return (
    <section data-section="experience" aria-labelledby="experience">
      <SectionHeading id="experience" title={title} />
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.company + item.period}>
            <p className="timeline-period">{item.period}</p>
            <div className="timeline-copy">
              <h3>{item.company}</h3>
              <p className="position-title">{item.title}</p>
              <p className="experience-detail">{item.detail}</p>
              <p className="tool-line">{item.tools}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
