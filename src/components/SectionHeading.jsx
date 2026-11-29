export default function SectionHeading({ id, title, children }) {
  return (
    <div className="section-heading">
      <h2 id={id} tabIndex={-1}>
        {title}
      </h2>
      <span className="section-rule" aria-hidden="true" />
      {children}
    </div>
  );
}
