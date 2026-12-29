/**
 * Infinite 2D marquee strip. The track is duplicated for a seamless loop;
 * the duplicate is aria-hidden. Pauses on hover and under reduced motion
 * (handled in globals.css).
 */
export default function Marquee({
  items,
  reverse = false,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="marquee-row">
      {items.map((item) => (
        <span key={item} className="marquee-item">
          {item}
          <span className="marquee-dot" aria-hidden />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${className}`} role="presentation">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
