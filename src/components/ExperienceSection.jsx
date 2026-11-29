import { useState } from "react";

export default function ExperienceSection({ items, label }) {
  const [selected, setSelected] = useState(0);
  const role = items[selected];
  return (
    <div className="role-browser">
      <ul className="role-index" aria-label={label}>
        {items.map((item, index) => (
          <li key={item.company + item.period}>
            <button
              type="button"
              aria-pressed={selected === index}
              aria-controls="role-detail"
              onClick={() => setSelected(index)}
            >
              <strong>{item.company}</strong>
              <span>{item.title}</span>
              <small>{item.period}</small>
            </button>
          </li>
        ))}
      </ul>
      <label className="role-picker">
        <span>{label}</span>
        <select value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
          {items.map((item, index) => (
            <option key={item.company + item.period} value={index}>
              {item.company} · {item.period}
            </option>
          ))}
        </select>
      </label>
      <article id="role-detail" className="role-detail" aria-labelledby="role-title">
        <p className="role-company">{role.company}</p>
        <h4 id="role-title">{role.title}</h4>
        <p className="career-period">{role.period}</p>
        <ul className="role-work">
          {role.work.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ul className="tech-tags">
          {role.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
