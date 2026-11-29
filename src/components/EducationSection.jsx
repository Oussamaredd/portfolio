import SectionHeading from "./SectionHeading";

export default function EducationSection({ items, languages, languagesLabel, title }) {
  return (
    <section data-section="education" aria-labelledby="education">
      <SectionHeading id="education" title={title} />
      <ul className="education-list">
        {items.map((item) => (
          <li key={item.school}>
            <p className="timeline-period">{item.period}</p>
            <div>
              <h3>
                {item.school}
                <span>{item.location}</span>
              </h3>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="language-line">
        <strong>{languagesLabel}</strong>
        {languages}
      </p>
    </section>
  );
}
