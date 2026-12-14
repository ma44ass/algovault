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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="md:col-span-2 bg-[#ffffff] border border-[#E2703A] rounded-lg px-5 py-4 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <span className="text-md font-semibold uppercase tracking-wider text-[#E2703A]">
            Solution Ledger
          </span>

          <h1 className="text-md font-bold text-[#1A1C1A] tracking-wider">
            Welcome!
          </h1>

          <p className="text-md text-[#726c6c]">
            Algorithmic solutions and pattern notes, compiled by Assma.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#1A1C1A]/10 text-sm">
          {latestSolution?.addedAt ? (
            <div className="inline-flex items-center gap-2 text-[#726c6c]">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1b680c] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1b680c]" />
              </span>
              <span>
                Latest:{" "}
                <span className="font-medium text-[#1A1C1A]">
                  {latestSolution.title}
                </span>{" "}
                <span className="text-md text-[#726c6c]">
                  ({latestSolution.addedAt})
                </span>
              </span>
            </div>
          ) : (
            <span />
          )}

          <span className="text-md font-semibold text-[#1b680c]">
            {totalSolutions} {totalSolutions === 1 ? "solution" : "solutions"}
          </span>
        </div>
      </div>

      <div className="bg-[#ffffff] border border-[#E2703A] rounded-lg px-5 py-4 flex flex-col justify-between">
        <h2 className="text-sm font-semibold text-[#E2703A] uppercase tracking-wider">
          Language Breakdown
        </h2>

        <div className="mt-3 space-y-2">
          {Object.entries(languageCounts).map(([language, count]) => (
            <div
              key={language}
              className="flex items-center justify-between text-md"
            >
              <span className="text-[#1A1C1A] font-medium capitalize flex items-center gap-2">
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