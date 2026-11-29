export default function StatusBadge({ children }) {
  return (
    <span className="availability">
      <i aria-hidden="true" />
      {children}
    </span>
  );
}
