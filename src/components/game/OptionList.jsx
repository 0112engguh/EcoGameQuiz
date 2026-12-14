import { motion } from "motion/react";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function OptionList({ options, eliminatedOptions, selectedAnswer, isLocked, onSelect }) {
  return (
    <div role="group" aria-label="Pilihan tindakan konservasi" className="flex flex-col gap-2.5">
      {options.map((optionText, index) => {
        const isEliminated = eliminatedOptions.includes(index);
        const isSelected = selectedAnswer === index;
        const isDisabled = isLocked || isEliminated;
        const letter = OPTION_LETTERS[index] ?? String(index + 1);

        return (
          <motion.button
            key={index}
            type="button"
            disabled={isDisabled}
            onClick={() => onSelect(index)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: isEliminated ? 0.48 : 1, y: 0 }}
            transition={{ duration: 0.18, delay: index * 0.03 }}
            className={
              isEliminated
                ? "flex min-h-12 w-full items-start gap-3 rounded-xl border border-[#D7DDD5] bg-[#F1F2EC] p-3.5 text-left text-[var(--color-ink-muted)]"
                : isSelected
                  ? "flex min-h-12 w-full items-start gap-3 rounded-xl border-2 border-[var(--color-forest)] bg-[var(--color-forest-tint)] p-3.5 text-left text-[var(--color-ink)]"
                  : "eco-interactive flex min-h-12 w-full items-start gap-3 rounded-xl border border-[var(--color-border-control)] bg-white p-3.5 text-left text-[var(--color-ink)] hover:border-[var(--color-forest)] hover:bg-[#F5FAF7] active:scale-[0.99]"
            }
          >
            <span
              className={
                isEliminated
                  ? "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DCE0D8] text-xs font-bold text-[#526058]"
                  : "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-forest-tint)] text-xs font-bold text-[var(--color-forest-tint-ink)]"
              }
              aria-hidden="true"
            >
              {letter}
            </span>
            <span className="flex-1 text-sm leading-relaxed font-medium">
              <span className={isEliminated ? "line-through" : ""}>{optionText}</span>
              {isEliminated && (
                <span className="mt-1 block text-xs font-semibold text-[#526058]">
                  Dieliminasi oleh bantuan 50:50
                </span>
              )}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
