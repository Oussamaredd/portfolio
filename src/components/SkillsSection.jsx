export default function SkillsSection({ items }) {
  return (
    <div className="skill-cards">
      {items.map((item) => (
        <details className="skill-card" key={item.title}>
          <summary>
            <span className="skill-title">
              {item.title}
              <span className="disclosure-mark" aria-hidden="true" />
            </span>
            <span className="skill-tools">{item.tools.join(" · ")}</span>
          </summary>
          <p>{item.detail}</p>
        </details>
      ))}
    </div>
  );
}
