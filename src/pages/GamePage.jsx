import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ConfirmDialog } from "../components/common/ConfirmDialog.jsx";
import { GameHud } from "../components/game/GameHud.jsx";
import { LifelineButton } from "../components/game/LifelineButton.jsx";
import { MissionCard } from "../components/game/MissionCard.jsx";
import { OptionList } from "../components/game/OptionList.jsx";

export function GamePage({
  mission,
  currentIndex,
  totalMissions,
  timeLeft,
  score,
  hintsLeft,
  hintUsedThisMission,
  eliminatedOptions,
  selectedAnswer,
  isLocked,
  onSelectAnswer,
  onUseHint,
  onExitGame
}) {
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  return (
    <div className="flex flex-1 flex-col gap-3.5">
      <GameHud
        currentMissionNumber={currentIndex + 1}
        totalMissions={totalMissions}
        timeLeft={timeLeft}
        score={score}
        hintsLeft={hintsLeft}
        onRequestExit={() => setConfirmExitOpen(true)}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={mission.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-3.5"
        >
          <MissionCard mission={mission} />

          <OptionList
            options={mission.options}
            eliminatedOptions={eliminatedOptions}
            selectedAnswer={selectedAnswer}
            isLocked={isLocked}
            onSelect={onSelectAnswer}
          />

          <LifelineButton
            hintsLeft={hintsLeft}
            hintUsedThisMission={hintUsedThisMission}
            isLocked={isLocked}
            onUseHint={onUseHint}
          />
        </motion.div>
      </AnimatePresence>

      <ConfirmDialog
        open={confirmExitOpen}
        title="Keluar dari misi?"
        description="Jika kamu kembali ke menu utama sekarang, progres dan skor sesi ini tidak akan disimpan."
        cancelLabel="Lanjutkan Misi"
        confirmLabel="Keluar ke Menu"
        destructive
        onCancel={() => setConfirmExitOpen(false)}
        onConfirm={() => {
          setConfirmExitOpen(false);
          onExitGame();
        }}
      />
    </div>
  );
}
