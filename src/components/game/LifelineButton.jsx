import { Scissors } from "lucide-react";

export function LifelineButton({ hintsLeft, hintUsedThisMission, isLocked, onUseHint }) {
  const isDisabled = isLocked || hintsLeft <= 0 || hintUsedThisMission;

  let helperLabel = "Hapus 2 pilihan yang salah";
  if (hintUsedThisMission) {
    helperLabel = "Sudah dipakai pada misi ini";
  } else if (hintsLeft <= 0) {
    helperLabel = "Bantuan sesi ini sudah habis";
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onUseHint}
      className={
        isDisabled
          ? "flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[#D7DDD5] bg-[#EFECE3] px-4 py-2.5 text-left text-sm font-semibold text-[#526058]"
          : "eco-interactive flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--color-ochre)] bg-[#FFF7EE] px-4 py-2.5 text-left text-sm font-semibold text-[#8C3F04] hover:bg-[#FDEBD6] active:scale-[0.99]"
      }
    >
      <span className="inline-flex items-center gap-2">
        <Scissors className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Bantuan 50:50 ({hintsLeft} tersisa)</span>
      </span>
      <span className="text-xs font-medium">{helperLabel}</span>
    </button>
  );
}
