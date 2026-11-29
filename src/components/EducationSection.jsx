import { Icon } from "./Icons";

export default function EducationSection({
  items,
  languages,
  languagesLabel,
  certifications,
  certificationsLabel,
}) {
  return (
    <div className="education-panel">
      <ul className="degree-cards">
        {items.map((item) => (
          <li key={item.school}>
            <p className="career-period">{item.period}</p>
            <h4>{item.school}</h4>
            <p className="degree-name">{item.detail}</p>
            <p className="degree-location">
              <Icon name="location" className="icon" />
              {item.location}
            </p>
          </li>
        ))}
      </ul>
      <div className="language-skills">
        <h4>{languagesLabel}</h4>
        <dl>
          {languages.map(([name, level]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>
      </div>
      <details className="certificates">
        <summary>
          {certificationsLabel}
          <span className="disclosure-mark" aria-hidden="true" />
        </summary>
        <ul>
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
