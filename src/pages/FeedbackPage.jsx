import { ArrowRight, CheckCircle2, Clock, Flag, XCircle } from "lucide-react";
import { motion } from "motion/react";

const OPTION_LETTERS = ["A", "B", "C", "D"];

const STATUS_META = {
  correct: {
    title: "Benar!",
    pointsText: "+100 poin",
    containerClass: "border-[#1B7A46] bg-[#E6F5EC] text-[#0F532E]",
    Icon: CheckCircle2
  },
  wrong: {
    title: "Belum tepat",
    pointsText: "+0 poin",
    containerClass: "border-[#C4362C] bg-[#FCEBE9] text-[#8F1F18]",
    Icon: XCircle
  },
  timeout: {
    title: "Waktu habis",
    pointsText: "+0 poin",
    containerClass: "border-[#C76210] bg-[#FFF1E2] text-[#8C3F04]",
    Icon: Clock
  }
};

export function FeedbackPage({
  mission,
  currentIndex,
  totalMissions,
  feedbackStatus,
  score,
  onNextMission
}) {
  const meta = STATUS_META[feedbackStatus] ?? STATUS_META.wrong;
  const StatusIcon = meta.Icon;
  const isLastMission = currentIndex + 1 >= totalMissions;
  const correctLetter = OPTION_LETTERS[mission.correctIndex] ?? "A";
  const correctOption = mission.options[mission.correctIndex];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-1 flex-col gap-4"
    >
      <div className="flex items-center justify-between rounded-2xl border border-[var(--color-border-soft)] bg-white px-4 py-3 text-sm font-bold">
        <span>
          Misi {currentIndex + 1}/{totalMissions} selesai
        </span>
        <span className="tabular-nums text-[var(--color-forest)]">Skor: {score}</span>
      </div>

      <section
        aria-labelledby="feedback-status-heading"
        className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-5 shadow-sm"
      >
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${meta.containerClass}`}
        >
          <div className="flex items-center gap-3">
            <StatusIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <div>
              <h1 id="feedback-status-heading" className="font-display text-xl font-bold">
                {meta.title}
              </h1>
              <p className="text-xs font-semibold">
                {mission.region}: {mission.topic}
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-white/80 px-2.5 py-1 text-sm font-bold tabular-nums">
            {meta.pointsText}
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-cream)] p-4">
          <h2 className="text-xs font-bold tracking-wide text-[var(--color-forest)] uppercase">
            Jawaban yang benar ({correctLetter})
          </h2>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--color-ink)]">
            {correctOption}
          </p>
        </div>

        <div className="mt-4">
          <h2 className="text-xs font-bold tracking-wide text-[var(--color-ink-muted)] uppercase">
            Fakta Konservasi
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
            {mission.explanation}
          </p>
        </div>

        <button
          type="button"
          onClick={onNextMission}
          className="eco-interactive mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-3 text-base font-bold text-white hover:bg-[var(--color-forest-hover)] active:scale-[0.99]"
        >
          <span>{isLastMission ? "Lihat Hasil Akhir" : "Misi Berikutnya"}</span>
          {isLastMission ? (
            <Flag className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </section>
    </motion.div>
  );
}
