import { useEffect, useRef } from "react";

/**
 * Runs a single 1-second countdown interval while `isRunning` is true.
 * Uses a ref for `onTimeout` so interval setup never duplicates on callback identity changes.
 */
export function useGameTimer({ isRunning, timeLeft, onTick, onTimeout }) {
  const onTickRef = useRef(onTick);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTickRef.current = onTick;
    onTimeoutRef.current = onTimeout;
  }, [onTick, onTimeout]);

  const isExpired = timeLeft <= 0;

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    if (isExpired) {
      onTimeoutRef.current();
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      onTickRef.current();
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isRunning, isExpired]);
}
