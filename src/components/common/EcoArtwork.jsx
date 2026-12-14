export function RegionEmblem({ region, className = "w-7 h-7" }) {
  const key = (region || "").toLowerCase();

  if (key.includes("sumatra")) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="8" fill="#E4F2EB" />
        <path d="M7 22c3-6 7-10 9-12 2 2 6 6 9 12" stroke="#17593F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 18c1.5 1.2 2.5 2.5 4 4 1.5-1.5 2.5-2.8 4-4" stroke="#B85A14" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="16" cy="9" r="2" fill="#B85A14" />
      </svg>
    );
  }

  if (key.includes("kalimantan")) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="8" fill="#E4F2EB" />
        <path d="M16 6c-5 4-8 8.5-8 13a8 8 0 0 0 16 0c0-4.5-3-9-8-13Z" fill="#17593F" />
        <path d="M16 11v14M16 16l4-3M16 20l-4-3" stroke="#F6F4EC" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("jawa")) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="8" fill="#E4F2EB" />
        <path d="M6 23l7-11 4 6 3-4 6 9H6Z" fill="#17593F" />
        <circle cx="22" cy="9.5" r="2.5" fill="#B85A14" />
      </svg>
    );
  }

  if (key.includes("sulawesi")) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="8" fill="#E4F2EB" />
        <path d="M11 10c0-2 2-3 5-3s5 1 5 3c0 3-3 5-5 7-2-2-5-4-5-7Z" fill="#B85A14" />
        <path d="M9 24c2-4 5-6 7-6s5 2 7 6" stroke="#17593F" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("papua")) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
        <rect width="32" height="32" rx="8" fill="#E4F2EB" />
        <path d="M8 21c4-1 7-4 8-9 3 1 6 0 8-3-1 5-3 9-7 12-3 2-6 3-9 0Z" fill="#B85A14" />
        <path d="M10 24c4-2 8-4 13-4" stroke="#17593F" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <rect width="32" height="32" rx="8" fill="#E4F2EB" />
      <path d="M6 19c2.5-2 5-2 7.5 0s5 2 7.5 0 4.5-2 5-1" stroke="#17593F" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 23.5c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0" stroke="#17593F" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="11" r="3.5" fill="#B85A14" />
    </svg>
  );
}

export function RankMedal({ rankId, title }) {
  const palette =
    rankId === "master"
      ? { ring: "#B85A14", fill: "#FFF1E2", inner: "#17593F", star: "#B85A14" }
      : rankId === "penjaga"
        ? { ring: "#17593F", fill: "#E4F2EB", inner: "#17593F", star: "#B85A14" }
        : { ring: "#43594F", fill: "#ECE9DC", inner: "#43594F", star: "#17593F" };

  return (
    <svg
      viewBox="0 0 88 88"
      width="88"
      height="88"
      role="img"
      aria-label={`Lencana predikat ${title}`}
      className="mx-auto shrink-0"
    >
      <circle cx="44" cy="44" r="40" fill={palette.fill} stroke={palette.ring} strokeWidth="3.5" />
      <path
        d="M44 18c-10 5-16 12-16 22 0 11 7 19 16 24 9-5 16-13 16-24 0-10-6-17-16-22Z"
        fill={palette.inner}
      />
      {rankId === "master" ? (
        <>
          <circle cx="44" cy="37" r="6" fill="#F6F4EC" />
          <path d="M34 50l10-8 10 8-3 4-7-5-7 5-3-4Z" fill={palette.star} />
        </>
      ) : rankId === "penjaga" ? (
        <path d="M44 27v24M44 34l7-4M44 41l-7-4" stroke="#F6F4EC" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M44 29c-4 3-6 7-6 11a6 6 0 0 0 12 0c0-4-2-8-6-11Z" fill="#F6F4EC" />
      )}
    </svg>
  );
}
