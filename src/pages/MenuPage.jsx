import { BookOpen, Compass, Trophy } from "lucide-react";
import { motion } from "motion/react";
import heroCrest from "../assets/hero-crest.webp";
import { SoundToggle } from "../components/common/SoundToggle.jsx";
import { MAX_NAME_LENGTH } from "../utils/gameLogic.js";

export function MenuPage({
  playerNameInput,
  onPlayerNameChange,
  soundEnabled,
  onToggleSound,
  onStartGame,
  onOpenGuide,
  onOpenLeaderboard
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onStartGame();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="flex flex-1 flex-col justify-between gap-5"
    >
      <header className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold tracking-wider text-[var(--color-forest)] uppercase">
          Jurnal Konservasi Nusantara
        </span>
        <SoundToggle soundEnabled={soundEnabled} onToggle={onToggleSound} />
      </header>

      <section className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-cream)] p-2">
            <img
              src={heroCrest}
              alt="Perisai ilustrasi hutan tropis Indonesia dengan burung rangkong dan harimau Sumatra"
              width={160}
              height={160}
              fetchPriority="high"
              className="h-36 w-36 rounded-xl object-contain sm:h-40 sm:w-40"
            />
          </div>
          <h1 className="font-display mt-4 text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
            EcoRanger: Penjaga Ekosistem
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Selesaikan 12 misi studi kasus konservasi satwa dan habitat Indonesia. Pilih tindakan yang aman dan bertanggung jawab sebelum waktu habis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="ranger-name"
              className="block text-sm font-bold text-[var(--color-ink)]"
            >
              Nama Ranger
            </label>
            <p id="ranger-name-hint" className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
              Maksimal {MAX_NAME_LENGTH} karakter. Kosongkan untuk memakai nama Ranger.
            </p>
            <input
              id="ranger-name"
              name="rangerName"
              type="text"
              value={playerNameInput}
              onChange={(event) => onPlayerNameChange(event.target.value)}
              maxLength={MAX_NAME_LENGTH}
              placeholder="Masukkan namamu..."
              aria-describedby="ranger-name-hint"
              autoComplete="nickname"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="mt-2 min-h-12 w-full rounded-xl border border-[var(--color-border-control)] bg-[var(--color-cream)] px-3.5 py-2.5 text-base font-medium text-[var(--color-ink)] placeholder:text-[#5E6E66] focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="eco-interactive flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-[var(--color-forest-hover)] active:scale-[0.99]"
          >
            <Compass className="h-5 w-5" aria-hidden="true" />
            <span>Mulai Misi</span>
          </button>
        </form>

        <nav aria-label="Menu pendukung" className="mt-3 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onOpenGuide}
            className="eco-interactive flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--color-border-control)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-stone)] active:scale-[0.99]"
          >
            <BookOpen className="h-4 w-4 text-[var(--color-forest)]" aria-hidden="true" />
            <span>Petunjuk</span>
          </button>
          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="eco-interactive flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--color-border-control)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-stone)] active:scale-[0.99]"
          >
            <Trophy className="h-4 w-4 text-[var(--color-ochre)]" aria-hidden="true" />
            <span>Peringkat</span>
          </button>
        </nav>
      </section>
    </motion.div>
  );
}
