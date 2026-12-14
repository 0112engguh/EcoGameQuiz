import { ArrowLeft, Clock, Lightbulb, Scissors, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const GUIDE_RULES = [
  {
    title: "12 Misi Nusantara",
    text: "Selesaikan 12 misi konservasi dari berbagai wilayah Indonesia, mulai dari Sumatra hingga Nusa Tenggara."
  },
  {
    title: "Batas Waktu 20 Detik",
    text: "Waktu menjawab adalah 20 detik untuk setiap misi. Timer berhenti otomatis setelah kamu memilih jawaban."
  },
  {
    title: "Skor Jawaban Benar",
    text: "Jawaban benar bernilai +100 poin dengan skor maksimal 1200 poin."
  },
  {
    title: "Jawaban Salah atau Waktu Habis",
    text: "Jawaban salah atau waktu habis bernilai 0 poin dan langsung menampilkan jawaban yang tepat."
  },
  {
    title: "Dua Bantuan 50:50 per Sesi",
    text: "Kamu memiliki dua bantuan 50:50 dalam satu sesi untuk menghapus dua pilihan yang salah, maksimal satu kali per misi."
  },
  {
    title: "Fakta Edukasi Lapangan",
    text: "Setelah menjawab, baca fakta konservasi singkat sebelum melanjutkan ke misi berikutnya."
  }
];

export function GuidePage({ onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-1 flex-col gap-4"
    >
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="eco-interactive inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-stone)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Menu</span>
        </button>
      </header>

      <section className="rounded-3xl border border-[var(--color-border-soft)] bg-white p-6 shadow-sm">
        <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">
          Petunjuk Permainan
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
          Pahami aturan berikut sebelum memulai patroli konservasi.
        </p>

        <ol className="mt-5 space-y-3">
          {GUIDE_RULES.map((rule, idx) => (
            <li
              key={rule.title}
              className="flex items-start gap-3 rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-cream)] p-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-forest)] text-xs font-bold text-white">
                {idx + 1}
              </span>
              <div>
                <h2 className="text-sm font-bold text-[var(--color-ink)]">{rule.title}</h2>
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {rule.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs font-semibold text-[var(--color-ink)]">
          <div className="flex items-center gap-2 rounded-xl bg-[var(--color-forest-tint)] p-3 text-[var(--color-forest-tint-ink)]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>0-400: Ranger Pemula</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[var(--color-forest-tint)] p-3 text-[var(--color-forest-tint-ink)]">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>401-800: Penjaga Hutan</span>
          </div>
          <div className="col-span-2 flex items-center gap-2 rounded-xl bg-[#FFF1E2] p-3 text-[#8C3F04]">
            <Scissors className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>801-1200: Master Ekosistem</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="eco-interactive mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--color-forest-hover)] active:scale-[0.99]"
        >
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>Siap Bertugas, Kembali ke Menu</span>
        </button>
      </section>
    </motion.div>
  );
}
