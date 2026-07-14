export default function SectionHeading({ eyebrow, title, align = "left" }) {
  return (
    <div className={`mb-14 md:mb-20 ${align === "center" ? "text-center" : ""}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display font-bold text-4xl md:text-6xl text-bone leading-tight">{title}</h2>
    </div>
  );
}
