import { RegionEmblem } from "../common/EcoArtwork.jsx";

export function MissionCard({ mission }) {
  return (
    <section
      aria-labelledby="mission-topic-heading"
      className="rounded-2xl border border-[var(--color-border-soft)] bg-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <RegionEmblem region={mission.region} className="h-10 w-10 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-[var(--color-forest)] uppercase">
            Wilayah {mission.region}
          </p>
          <h1
            id="mission-topic-heading"
            className="font-display text-lg font-bold leading-snug text-[var(--color-ink)] sm:text-xl"
          >
            {mission.topic}
          </h1>
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink)] sm:text-base">
        {mission.question}
      </p>
    </section>
  );
}
