export default function SectionHeading({ children, dark = false }) {
  return (
    <div className={`section-heading ${dark ? 'on-dark' : ''}`}>
      <span className="heading-rule" aria-hidden="true" />
      <h2>{children}</h2>
    </div>
  );
}
