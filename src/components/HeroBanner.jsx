export default function HeroBanner({ totalSolutions, solutions }) {
  const languageCounts = solutions.reduce((acc, curr) => {
    if (!curr.language) return acc;
    const key = curr.language.toLowerCase();
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const latestSolution = solutions.reduce((latest, curr) => {
    if (!curr.addedAt) return latest;
    if (!latest || curr.addedAt > latest.addedAt) return curr;
    return latest;
  }, null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
      <div className="md:col-span-2 bg-[#ffffff] border border-[#E2703A] rounded-lg p-4 sm:px-5 sm:py-4 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E2703A]">
            Solution Ledger
          </span>

          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1A1C1A] tracking-tight">
            Welcome!
          </h1>

          <p className="text-sm sm:text-base text-[#726c6c]">
            Algorithmic solutions and pattern notes, compiled by Assma.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2.5 border-t border-[#1A1C1A]/10 text-sm">
          {latestSolution?.addedAt ? (
            <div className="inline-flex items-start gap-2 text-[#726c6c] min-w-0">
              <span
                className="relative flex h-2 w-2 shrink-0 mt-1.5"
                aria-hidden="true"
              >
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1b680c] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1b680c]" />
              </span>
              <span className="leading-snug">
                Latest:{" "}
                <span className="font-medium text-[#1A1C1A]">
                  {latestSolution.title}
                </span>{" "}
                <span className="text-xs sm:text-sm text-[#726c6c] whitespace-nowrap">
                  ({latestSolution.addedAt})
                </span>
              </span>
            </div>
          ) : (
            <span />
          )}

          <span className="text-sm sm:text-base font-semibold text-[#1b680c] shrink-0">
            {totalSolutions} {totalSolutions === 1 ? "solution" : "solutions"}
          </span>
        </div>
      </div>

      <div className="bg-[#ffffff] border border-[#E2703A] rounded-lg p-4 sm:px-5 sm:py-4 flex flex-col justify-center gap-3">
        <h2 className="text-xs sm:text-sm font-semibold text-[#E2703A] uppercase tracking-wider">
          Language Breakdown
        </h2>

        <div className="space-y-2">
          {Object.entries(languageCounts).map(([language, count]) => (
            <div
              key={language}
              className="flex items-center justify-between text-sm sm:text-base"
            >
              <span className="text-[#1A1C1A] font-medium capitalize">
                {language}
              </span>
              <span className="font-semibold text-[#1A1C1A]">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
