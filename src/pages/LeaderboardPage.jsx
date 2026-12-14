import { AlertTriangle, ArrowLeft, Compass, Trash2, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ConfirmDialog } from "../components/common/ConfirmDialog.jsx";

function formatLeaderboardDate(isoDate) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date(isoDate));
  } catch {
    return "-";
  }
}

export function LeaderboardPage({
  entries,
  corrupted,
  storageAvailable,
  onClearLeaderboard,
  onStartFromEmpty,
  onBack
}) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-1 flex-col gap-4"
    >
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="eco-interactive inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-stone)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Menu</span>
        </button>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="eco-interactive inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#C4362C] bg-white px-3.5 py-2 text-xs font-semibold text-[#8F1F18] hover:bg-[#FCEBE9]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Hapus Peringkat</span>
          </button>
        )}
      </header>

      <section className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Trophy className="h-6 w-6 text-[var(--color-ochre)]" aria-hidden="true" />
          <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">
            Peringkat Lokal
          </h1>
        </div>
        <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
          Menampilkan maksimal lima skor tertinggi yang tersimpan di perangkat dan browser ini, bukan peringkat global.
        </p>

        {corrupted && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#C76210] bg-[#FFF1E2] p-3 text-xs font-medium text-[#8C3F04]"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Data peringkat sebelumnya tidak valid dan telah diatur ulang agar aplikasi tetap berjalan normal.
            </span>
          </div>
        )}

        {!storageAvailable && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#C76210] bg-[#FFF1E2] p-3 text-xs font-medium text-[#8C3F04]"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Penyimpanan lokal browser sedang tidak tersedia, sehingga riwayat peringkat tidak dapat disimpan.
            </span>
          </div>
        )}

        {entries.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--color-border-control)] bg-[var(--color-cream)] p-6 text-center">
            <p className="text-sm font-bold text-[var(--color-ink)]">
              Belum ada catatan peringkat lokal.
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Selesaikan 12 misi konservasi untuk mencatat skor pertamamu di perangkat ini.
            </p>
            <button
              type="button"
              onClick={onStartFromEmpty}
              className="eco-interactive mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-forest-hover)]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Mulai Misi Sekarang</span>
            </button>
          </div>
        ) : (
          <ol className="mt-5 space-y-2.5">
            {entries.map((entry, idx) => (
              <li
                key={`${entry.name}-${entry.date}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-cream)] px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={
                      idx === 0
                        ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--color-ochre)] text-sm font-bold text-white"
                        : "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--color-forest-tint)] text-sm font-bold text-[var(--color-forest-tint-ink)]"
                    }
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--color-ink)]">
                      {entry.name}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {formatLeaderboardDate(entry.date)}
                      {typeof entry.correctAnswers === "number"
                        ? ` · ${entry.correctAnswers}/12 benar`
                        : ""}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="block text-lg font-extrabold tabular-nums text-[var(--color-forest)]">
                    {entry.score}
                  </span>
                  <span className="block text-[11px] font-semibold text-[var(--color-ink-muted)]">
                    poin
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Hapus semua peringkat lokal?"
        description="Seluruh catatan 5 skor tertinggi di perangkat ini akan dihapus permanen dan tidak bisa dikembalikan."
        cancelLabel="Batal"
        confirmLabel="Hapus Peringkat"
        destructive
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          setConfirmClearOpen(false);
          onClearLeaderboard();
        }}
      />
    </motion.div>
  );
}
