import { Volume2, VolumeX } from "lucide-react";

export function SoundToggle({ soundEnabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Matikan efek suara" : "Aktifkan efek suara"}
      className="eco-interactive inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-stone)] active:scale-[0.98]"
    >
      {soundEnabled ? (
        <Volume2 className="h-4 w-4 text-[var(--color-forest)]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
      )}
      <span>{soundEnabled ? "Suara Aktif" : "Suara Mati"}</span>
    </button>
  );
}
