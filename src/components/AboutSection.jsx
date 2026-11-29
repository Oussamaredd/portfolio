export default function AboutSection({ about, title }) {
  return (
    <section data-section="about" className="about-section" aria-labelledby="about">
      <p className="kicker">
        <span aria-hidden="true" />
        {title}
      </p>
      <h2 className="intro-heading" id="about" tabIndex={-1}>
        {about.lead} <em>{about.emphasis}</em>
      </h2>
      <p className="intro-copy">{about.text}</p>
      <dl className="metric-strip">
        {about.metrics.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
