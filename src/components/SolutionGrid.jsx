import { useState } from "react";

import SolutionCard from "./SolutionCard";

export default function SolutionGrid({
  solutions,
  selectedLanguage,
  selectedDifficulty,
  searchQuery,
  onOpenModal,
  selectedCategories = [],
  onResetFilters,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredSolutions = solutions.filter((item) => {
    const matchesLanguage =
      selectedLanguage === "all" ||
      item.language?.toLowerCase() === selectedLanguage.toLowerCase();

    const matchesDifficulty =
      selectedDifficulty === "all" ||
      item.difficulty?.toLowerCase() === selectedDifficulty.toLowerCase();

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some(
        (category) => category.toLowerCase() === item.category?.toLowerCase(),
      );

    const query = searchQuery.toLowerCase();

    const matchesSearch =
      item.title?.toLowerCase().includes(query) ||
      item.category?.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query) ||
      item.language?.toLowerCase().includes(query);

    return (
      matchesLanguage && matchesDifficulty && matchesCategory && matchesSearch
    );
  });

  if (filteredSolutions.length === 0) {
    return (
      <div className="text-center py-12 bg-[#F7F4EA] border border-[#E5E0D8] rounded-xl">
        <p className="text-[#1A1C1A] font-medium">No solutions found.</p>
        <p className="text-[#6C726E] text-md mt-1">
          Try adjusting your category checkboxes, difficulty filter, or search
          query.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#E2703A] px-4 py-2 text-md font-medium text-white hover:bg-[#cf622f] cursor-pointer"
        >
          Reset All filters
        </button>
      </div>
    );
  }
  const globalNewestDateValue = solutions.reduce((latestTime, item) => {
    if (!item.addedAt) return latestTime;
    const parsedTime = Date.parse(item.addedAt);
    if (Number.isNaN(parsedTime)) return latestTime;
    return parsedTime > latestTime ? parsedTime : latestTime;
  }, Number.NEGATIVE_INFINITY);

  const isGlobalNewestByDate = (item) => {
    if (!item.addedAt || globalNewestDateValue === Number.NEGATIVE_INFINITY) {
      return false;
    }
    return Date.parse(item.addedAt) === globalNewestDateValue;
  };

  const totalPages = Math.ceil(filteredSolutions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSolutions = filteredSolutions.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#FBF9F1] border border-[#E5E0D8] rounded-lg overflow-hidden divide-y divide-[#E5E0D8]">
        {currentSolutions.map((solution) => (
          <div
            key={solution.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenModal(solution)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenModal(solution);
              }
            }}
            className="group cursor-pointer"
          >
            <SolutionCard
              solution={solution}
              isNew={isGlobalNewestByDate(solution)}
            />
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E5E0D8]">
          <span className="text-sm sm:text-md text-[#8A908C] font-medium text-center sm:text-left">
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + itemsPerPage, filteredSolutions.length)} of{" "}
            {filteredSolutions.length} solutions
          </span>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-sm bg-[#F7F4EA] border border-[#E5E0D8] text-sm sm:text-md font-semibold text-[#1A1C1A] whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#EFEADF] transition-colors cursor-pointer"
            >
              &larr; Prev
            </button>

            <span className="text-sm sm:text-md font-semibold text-[#6C726E] px-2 whitespace-nowrap shrink-0">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-sm bg-[#F7F4EA] border border-[#E5E0D8] text-sm sm:text-md font-semibold text-[#1A1C1A] whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#EFEADF] transition-colors cursor-pointer"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
