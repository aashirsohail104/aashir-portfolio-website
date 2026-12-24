type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-head${align === "center" ? " section-head--center" : ""}`}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      <div className="section-rule" aria-hidden="true" />
      {lead ? <p className="section-lead">{lead}</p> : null}
    </header>
  );
}
