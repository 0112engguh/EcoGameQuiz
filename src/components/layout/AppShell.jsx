import { MotionConfig } from "motion/react";
import { WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

export function AppShell({ children, announcement }) {
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );

  useEffect(() => {
    function handleOnline() {
      setIsOffline(false);
    }
    function handleOffline() {
      setIsOffline(true);
    }
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full px-4 py-4 sm:py-6 flex flex-col items-center">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-[var(--color-forest)] px-4 py-2 text-sm font-semibold text-white"
        >
          Langsung ke konten utama
        </a>

        <div className="w-full max-w-md flex flex-1 flex-col">
          {isOffline && (
            <div
              role="status"
              className="mb-3 flex items-center gap-2 rounded-xl border border-[#C76210] bg-[#FFF1E2] px-3.5 py-2 text-xs font-medium text-[#8C3F04]"
            >
              <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Mode offline aktif. Aplikasi berjalan menggunakan aset lokal perangkat.</span>
            </div>
          )}

          <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col outline-none">
            {children}
          </main>

          <footer className="mt-6 pb-2 text-center text-xs text-[var(--color-ink-muted)]">
            EcoRanger: Penjaga Ekosistem &middot; Penyimpanan skor bersifat lokal di perangkat ini
          </footer>
        </div>

        <div aria-live="polite" aria-atomic="true" className="visually-hidden">
          {announcement}
        </div>
      </div>
    </MotionConfig>
  );
}
