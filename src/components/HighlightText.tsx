type Props = { text: string; highlight?: string; className?: string };

/** Renders `text` with the first occurrence of `highlight` wrapped in a styled span. */
export default function HighlightText({ text, highlight, className }: Props) {
  const i = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className={className}>{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  );
}
