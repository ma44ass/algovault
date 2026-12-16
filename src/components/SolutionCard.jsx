const difficultyMarker = {
  Easy: "text-emerald-700",
  Intermediate: "text-amber-700",
  Hard: "text-rose-700",
};

export default function SolutionCard({ solution, isNew = false }) {
  const approachCount = solution.approaches?.length || 1;
  const difficultyClass =
    difficultyMarker[solution.difficulty] || "text-[#5C625E]";

  return (
    <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-[#FBF9F1] group-hover:bg-[#F7F4EA] transition-colors cursor-pointer">
      {/* Number, Title & Summary */}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-sm font-mono text-[#E2703A] shrink-0">
            #{String(solution.id).padStart(2, "0")}
          </span>
          <h3 className="text-md font-bold text-[#1A1C1A] group-hover:text-[#E2703A] transition-colors truncate">
            {solution.title}
          </h3>

          {/* New solution badge */}
          {isNew && (
            <span className="text-[13px] font-semibold tracking-wider px-2 py-0.5 rounded-md bg-[#1B680C]/15 text-[#1B680C] shrink-0 motion-safe:animate-pulse">
              New
            </span>
          )}
        </div>

        <p className="text-sm text-[#6C726E] line-clamp-1 md:max-w-xs lg:max-w-md xl:max-w-lg">
          {solution.description}
        </p>
      </div>

      {/* Metadata */}
      <div className="pt-2.5 sm:pt-0 border-t sm:border-t-0 border-[#E5E0D8]/80 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 shrink-0 text-xs sm:text-sm">
        <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-4">
          {solution.language && (
            <span className="font-medium text-[#6C726E] capitalize">
              {solution.language}
            </span>
          )}

          {solution.category && (
            <span className="font-medium text-[#5C625E] truncate">
              {solution.category}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-start gap-4">
          {solution.difficulty && (
            <span className={`font-semibold ${difficultyClass}`}>
              {solution.difficulty}
            </span>
          )}

          <span className="text-[#8A908C] hidden lg:inline">
            {approachCount} {approachCount === 1 ? "approach" : "approaches"}
          </span>

          <span className="font-semibold text-[#E2703A] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
            View &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
