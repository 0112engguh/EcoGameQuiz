import { AlertTriangle, Home, RotateCcw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { RankMedal } from "../components/common/EcoArtwork.jsx";
import { getRankPredicate } from "../utils/gameLogic.js";

function formatShortDate(isoDate) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(new Date(isoDate));
  } catch {
    return "-";
  }
}

export function ResultPage({
  playerName,
  score,
  correctAnswers,
  totalMissions,
  leaderboard,
  currentSessionId,
  storageSaved,
  onPlayAgain,
  onBackToMenu
}) {
  const rank = getRankPredicate(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="flex flex-1 flex-col gap-4"
    >
      <section className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-6 text-center shadow-sm">
        <RankMedal rankId={rank.id} title={rank.title} />

        <p className="mt-3 text-xs font-bold tracking-wider text-[var(--color-forest)] uppercase">
          Laporan Misi Selesai
        </p>
        <h1 className="font-display mt-1 text-2xl font-bold text-[var(--color-ink)]">
          {rank.title}
        </h1>
        <p className="mt-1 text-sm font-semibold text-[var(--color-ink-muted)]">
          Ranger: {playerName}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl bg-[var(--color-forest-tint)] p-3.5 text-[var(--color-forest-tint-ink)]">
            <span className="block text-xs font-semibold">Skor Akhir</span>
            <span className="mt-0.5 block text-2xl font-extrabold tabular-nums">
              {score}
              <span className="text-sm font-semibold"> / 1200</span>
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--color-stone)] p-3.5 text-[var(--color-ink)]">
            <span className="block text-xs font-semibold text-[var(--color-ink-muted)]">
              Jawaban Benar
            </span>
            <span className="mt-0.5 block text-2xl font-extrabold tabular-nums">
              {correctAnswers}
              <span className="text-sm font-semibold"> / {totalMissions}</span>
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {rank.summary}
        </p>

        {!storageSaved && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#C76210] bg-[#FFF1E2] p-3 text-left text-xs font-medium text-[#8C3F04]"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Penyimpanan perangkat tidak tersedia atau penuh, sehingga skor sesi ini mungkin tidak tersimpan ke peringkat lokal.
            </span>
          </div>
        )}
      </section>

      <section
        aria-labelledby="result-leaderboard-heading"
        className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-5 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="result-leaderboard-heading"
            className="flex items-center gap-2 text-base font-bold text-[var(--color-ink)]"
          >
            <Trophy className="h-4 w-4 text-[var(--color-ochre)]" aria-hidden="true" />
            <span>5 Peringkat Lokal Teratas</span>
          </h2>
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">Perangkat ini</span>
        </div>

        {leaderboard.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
            Belum ada skor tersimpan di perangkat ini.
          </p>
        ) : (
          <ol className="mt-3 space-y-2">
            {leaderboard.map((entry, idx) => {
              const isCurrent = entry.sessionId && entry.sessionId === currentSessionId;
              return (
                <li
                  key={`${entry.name}-${entry.date}-${idx}`}
                  className={
                    isCurrent
                      ? "flex items-center justify-between rounded-xl border border-[var(--color-forest)] bg-[var(--color-forest-tint)] px-3.5 py-2.5 text-sm"
                      : "flex items-center justify-between rounded-xl bg-[var(--color-cream)] px-3.5 py-2.5 text-sm"
                  }
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-[var(--color-ink)]">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[var(--color-ink)]">
                        {entry.name}
                        {isCurrent ? " (Sesi ini)" : ""}
                      </p>
                      <p className="text-xs text-[var(--color-ink-muted)]">
                        {formatShortDate(entry.date)}
                      </p>
                    </div>
                  </div>
                  <span className="ml-2 shrink-0 font-extrabold tabular-nums text-[var(--color-forest)]">
                    {entry.score}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onPlayAgain}
          className="eco-interactive flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--color-forest-hover)] active:scale-[0.99]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Main Lagi</span>
        </button>
        <button
          type="button"
          onClick={onBackToMenu}
          className="eco-interactive flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--color-border-control)] bg-white px-4 py-3 text-sm font-bold text-[var(--color-ink)] hover:bg-[var(--color-stone)] active:scale-[0.99]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Menu Utama</span>
        </button>
      </div>
    </motion.div>
  );
}
