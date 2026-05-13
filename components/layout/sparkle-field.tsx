export function SparkleField({ className = "" }: { className?: string }) {
  const spots = [
    { top: "8%", left: "12%", delay: "0s" },
    { top: "18%", left: "78%", delay: "0.7s" },
    { top: "42%", left: "6%", delay: "1.1s" },
    { top: "55%", left: "88%", delay: "0.3s" },
    { top: "72%", left: "22%", delay: "1.4s" },
    { top: "30%", left: "48%", delay: "2s" },
    { top: "88%", left: "62%", delay: "0.9s" },
  ];
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden ${className}`}
      aria-hidden
    >
      {spots.map((s, i) => (
        <span
          key={i}
          className="sparkle-dot"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}
