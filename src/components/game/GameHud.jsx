import { Clock, LogOut, Scissors, Trophy } from "lucide-react";
import { ProgressBar } from "../common/ProgressBar.jsx";

export function GameHud({
  currentMissionNumber,
  totalMissions,
  timeLeft,
  score,
  hintsLeft,
  onRequestExit
}) {
  const isWarning = timeLeft <= 5;

  return (
    <header className="rounded-2xl border border-[var(--color-border-soft)] bg-white p-3.5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-[var(--color-forest-tint)] px-2.5 py-1 text-xs font-bold text-[var(--color-forest-tint-ink)]">
            Misi {currentMissionNumber}/{totalMissions}
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-muted)]"
            aria-label={`Sisa bantuan 50:50 sebanyak ${hintsLeft}`}
          >
            <Scissors className="h-3.5 w-3.5 text-[var(--color-ochre)]" aria-hidden="true" />
            <span>50:50: {hintsLeft}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onRequestExit}
          aria-label="Keluar dari misi ke menu utama"
          className="eco-interactive inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-transparent px-2.5 py-1.5 text-xs font-semibold text-[var(--color-ink-muted)] hover:bg-[var(--color-stone)] hover:text-[var(--color-ink)]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>

      <div className="mt-2.5">
        <ProgressBar
          current={currentMissionNumber}
          total={totalMissions}
          label={`Progres misi ${currentMissionNumber} dari ${totalMissions}`}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div
          className={
            isWarning
              ? "inline-flex items-center gap-1.5 rounded-xl border border-[#C76210] bg-[#FFF1E2] px-3 py-1.5 text-sm font-bold text-[#8C3F04]"
              : "inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-stone)] px-3 py-1.5 text-sm font-bold text-[var(--color-ink)]"
          }
        >
          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            {timeLeft} detik{isWarning ? " (Segera pilih)" : ""}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-forest-tint)] px-3 py-1.5 text-sm font-bold text-[var(--color-forest-tint-ink)]">
          <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">Skor: {score}</span>
        </div>
      </div>
    </header>
  );
}
