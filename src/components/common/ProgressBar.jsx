export function ProgressBar({ current, total, label = "Progres misi" }) {
  const safeTotal = total > 0 ? total : 1;
  const clamped = Math.min(Math.max(current, 0), safeTotal);
  const percent = Math.round((clamped / safeTotal) * 100);

  return (
    <div className="w-full">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={clamped}
        className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-stone)]"
      >
        <div
          className="h-full origin-left rounded-full bg-[var(--color-forest)] transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `scaleX(${percent / 100})` }}
        />
      </div>
    </div>
  );
}
