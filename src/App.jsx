import { useCallback, useEffect, useRef, useState } from "react";
import { AppShell } from "./components/layout/AppShell.jsx";
import { MISSIONS } from "./data/missions.js";
import { useGameTimer } from "./hooks/useGameTimer.js";
import { FeedbackPage } from "./pages/FeedbackPage.jsx";
import { GamePage } from "./pages/GamePage.jsx";
import { GuidePage } from "./pages/GuidePage.jsx";
import { LeaderboardPage } from "./pages/LeaderboardPage.jsx";
import { MenuPage } from "./pages/MenuPage.jsx";
import { ResultPage } from "./pages/ResultPage.jsx";
import { audioService } from "./services/audioService.js";
import {
  clearLeaderboard,
  loadLeaderboard,
  loadSavedPlayerName,
  loadSoundEnabled,
  saveLeaderboardEntry,
  savePlayerName,
  saveSoundEnabled
} from "./services/storageService.js";
import {
  calculateNextScore,
  DEFAULT_PLAYER_NAME,
  INITIAL_HINTS,
  MISSION_DURATION_SECONDS,
  normalizePlayerName,
  pickEliminatedOptions
} from "./utils/gameLogic.js";

function createSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [playerNameInput, setPlayerNameInput] = useState(() => {
    const saved = loadSavedPlayerName();
    return saved === DEFAULT_PLAYER_NAME ? "" : saved;
  });
  const [playerName, setPlayerName] = useState(() => loadSavedPlayerName());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [hintsLeft, setHintsLeft] = useState(INITIAL_HINTS);
  const [hintUsedThisMission, setHintUsedThisMission] = useState(false);
  const [timeLeft, setTimeLeft] = useState(MISSION_DURATION_SECONDS);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedbackStatus, setFeedbackStatus] = useState(null);
  const [eliminatedOptions, setEliminatedOptions] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(() => loadSoundEnabled());

  const [sessionId, setSessionId] = useState(() => createSessionId());
  const [leaderboardState, setLeaderboardState] = useState(() => loadLeaderboard());
  const [storageSaved, setStorageSaved] = useState(true);
  const [announcement, setAnnouncement] = useState("");

  const missionResolvedRef = useRef(false);
  const savedSessionIdRef = useRef(null);

  const currentMission = MISSIONS[currentIndex] ?? MISSIONS[0];
  const totalMissions = MISSIONS.length;

  useEffect(() => {
    const titleByScreen = {
      menu: "EcoRanger: Penjaga Ekosistem",
      guide: "Petunjuk Permainan | EcoRanger",
      play: `Misi ${currentIndex + 1}/${totalMissions} | EcoRanger`,
      feedback: `Pembahasan Misi ${currentIndex + 1}/${totalMissions} | EcoRanger`,
      result: "Hasil Akhir | EcoRanger",
      leaderboard: "Peringkat Lokal | EcoRanger"
    };
    document.title = titleByScreen[screen] ?? "EcoRanger: Penjaga Ekosistem";
  }, [screen, currentIndex, totalMissions]);

  const handleTimeout = useCallback(() => {
    if (screen !== "play" || missionResolvedRef.current) {
      return;
    }
    missionResolvedRef.current = true;
    setSelectedAnswer(null);
    setFeedbackStatus("timeout");
    audioService.playTimeout(soundEnabled);
    setAnnouncement("Waktu habis. Jawaban yang benar telah ditampilkan.");
    setScreen("feedback");
  }, [screen, soundEnabled]);

  const handleTick = useCallback(() => {
    setTimeLeft((prev) => {
      const next = Math.max(0, prev - 1);
      if (next === 5) {
        setAnnouncement("Waktu tersisa 5 detik.");
      }
      return next;
    });
  }, []);

  useGameTimer({
    isRunning: screen === "play" && selectedAnswer === null && feedbackStatus === null,
    timeLeft,
    onTick: handleTick,
    onTimeout: handleTimeout
  });

  function startSession(rawName = playerNameInput) {
    const normalized = normalizePlayerName(rawName);
    savePlayerName(normalized);
    missionResolvedRef.current = false;
    savedSessionIdRef.current = null;

    setSessionId(createSessionId());
    setPlayerName(normalized);
    setCurrentIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setHintsLeft(INITIAL_HINTS);
    setHintUsedThisMission(false);
    setTimeLeft(MISSION_DURATION_SECONDS);
    setSelectedAnswer(null);
    setFeedbackStatus(null);
    setEliminatedOptions([]);
    setStorageSaved(true);
    setAnnouncement(`Misi dimulai untuk Ranger ${normalized}.`);

    audioService.playClick(soundEnabled);
    setScreen("play");
  }

  function handleToggleSound() {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      if (next) {
        audioService.playClick(true);
      }
      setAnnouncement(next ? "Efek suara diaktifkan." : "Efek suara dimatikan.");
      return next;
    });
  }

  function handleSelectAnswer(optionIndex) {
    if (screen !== "play" || missionResolvedRef.current) {
      return;
    }
    if (eliminatedOptions.includes(optionIndex)) {
      return;
    }

    missionResolvedRef.current = true;
    const isCorrect = optionIndex === currentMission.correctIndex;

    setSelectedAnswer(optionIndex);
    setScore((prev) => calculateNextScore(prev, isCorrect));
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
      setFeedbackStatus("correct");
      audioService.playCorrect(soundEnabled);
      setAnnouncement("Jawaban benar! Kamu mendapatkan 100 poin.");
    } else {
      setFeedbackStatus("wrong");
      audioService.playWrong(soundEnabled);
      setAnnouncement("Jawaban belum tepat. Periksa fakta konservasi yang benar.");
    }
    setScreen("feedback");
  }

  function handleUseHint() {
    if (
      screen !== "play" ||
      missionResolvedRef.current ||
      hintsLeft <= 0 ||
      hintUsedThisMission
    ) {
      return;
    }

    const toEliminate = pickEliminatedOptions(
      currentMission.options.length,
      currentMission.correctIndex
    );
    setEliminatedOptions(toEliminate);
    setHintsLeft((prev) => Math.max(0, prev - 1));
    setHintUsedThisMission(true);
    audioService.playHint(soundEnabled);
    setAnnouncement("Bantuan 50:50 aktif. Dua pilihan yang salah telah dihapus.");
  }

  function handleNextMission() {
    audioService.playClick(soundEnabled);

    if (currentIndex + 1 < totalMissions) {
      missionResolvedRef.current = false;
      setCurrentIndex((prev) => prev + 1);
      setTimeLeft(MISSION_DURATION_SECONDS);
      setSelectedAnswer(null);
      setFeedbackStatus(null);
      setEliminatedOptions([]);
      setHintUsedThisMission(false);
      setScreen("play");
      return;
    }

    if (savedSessionIdRef.current !== sessionId) {
      savedSessionIdRef.current = sessionId;
      const resultEntry = {
        name: playerName,
        score,
        correctAnswers,
        date: new Date().toISOString(),
        sessionId
      };
      const { entries, saved } = saveLeaderboardEntry(resultEntry);
      setLeaderboardState({
        entries,
        corrupted: false,
        storageAvailable: saved
      });
      setStorageSaved(saved);
    }

    audioService.playComplete(soundEnabled);
    setAnnouncement(`Seluruh 12 misi selesai. Skor akhir kamu ${score} dari 1200.`);
    setScreen("result");
  }

  function handleOpenLeaderboard() {
    audioService.playClick(soundEnabled);
    setLeaderboardState(loadLeaderboard());
    setScreen("leaderboard");
  }

  function handleClearLeaderboard() {
    clearLeaderboard();
    setLeaderboardState({ entries: [], corrupted: false, storageAvailable: true });
    audioService.playClick(soundEnabled);
    setAnnouncement("Peringkat lokal telah dihapus.");
  }

  function handleBackToMenu() {
    audioService.playClick(soundEnabled);
    missionResolvedRef.current = false;
    setScreen("menu");
  }

  return (
    <AppShell announcement={announcement}>
      {screen === "menu" && (
        <MenuPage
          playerNameInput={playerNameInput}
          onPlayerNameChange={setPlayerNameInput}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onStartGame={() => startSession(playerNameInput)}
          onOpenGuide={() => {
            audioService.playClick(soundEnabled);
            setScreen("guide");
          }}
          onOpenLeaderboard={handleOpenLeaderboard}
        />
      )}

      {screen === "guide" && <GuidePage onBack={handleBackToMenu} />}

      {screen === "play" && (
        <GamePage
          mission={currentMission}
          currentIndex={currentIndex}
          totalMissions={totalMissions}
          timeLeft={timeLeft}
          score={score}
          hintsLeft={hintsLeft}
          hintUsedThisMission={hintUsedThisMission}
          eliminatedOptions={eliminatedOptions}
          selectedAnswer={selectedAnswer}
          isLocked={selectedAnswer !== null || feedbackStatus !== null}
          onSelectAnswer={handleSelectAnswer}
          onUseHint={handleUseHint}
          onExitGame={handleBackToMenu}
        />
      )}

      {screen === "feedback" && (
        <FeedbackPage
          mission={currentMission}
          currentIndex={currentIndex}
          totalMissions={totalMissions}
          feedbackStatus={feedbackStatus}
          score={score}
          onNextMission={handleNextMission}
        />
      )}

      {screen === "result" && (
        <ResultPage
          playerName={playerName}
          score={score}
          correctAnswers={correctAnswers}
          totalMissions={totalMissions}
          leaderboard={leaderboardState.entries}
          currentSessionId={sessionId}
          storageSaved={storageSaved}
          onPlayAgain={() => startSession(playerName)}
          onBackToMenu={handleBackToMenu}
        />
      )}

      {screen === "leaderboard" && (
        <LeaderboardPage
          entries={leaderboardState.entries}
          corrupted={leaderboardState.corrupted}
          storageAvailable={leaderboardState.storageAvailable}
          onClearLeaderboard={handleClearLeaderboard}
          onStartFromEmpty={() => startSession(playerNameInput)}
          onBack={handleBackToMenu}
        />
      )}
    </AppShell>
  );
}
