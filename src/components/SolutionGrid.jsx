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

  const newestIndex = filteredSolutions.reduce(
    (mostRecentIndex, item, currentIndex, items) => {
      const currentNewest = items[mostRecentIndex];
      const itemDate = item.addedAt || "";
      const newestDate = currentNewest.addedAt || "";

      if (itemDate > newestDate) return currentIndex;
      if (itemDate === newestDate && (item.id ?? 0) > (currentNewest.id ?? 0)) {
        return currentIndex;
      }
      return mostRecentIndex;
    },
    0,
  );

  const displayedSolutions =
    newestIndex > 0
      ? [
          filteredSolutions[newestIndex],
          ...filteredSolutions.slice(0, newestIndex),
          ...filteredSolutions.slice(newestIndex + 1),
        ]
      : filteredSolutions;

  const featuredNewId = displayedSolutions[0]?.id;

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
              isNew={solution.id === featuredNewId}
            />
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E0D8]">
          <span className=" text-md text-[#8A908C] font-medium">
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + itemsPerPage, filteredSolutions.length)} of{" "}
            {filteredSolutions.length} solutions
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-sm bg-[#F7F4EA] border border-[#E5E0D8] text-md font-semibold text-[#1A1C1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#EFEADF] transition-colors cursor-pointer"
            >
              &larr; Prev
            </button>

            <span className="text-md font-semibold text-[#6C726E] px-2">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-sm bg-[#F7F4EA] border border-[#E5E0D8] text-md font-semibold text-[#1A1C1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#EFEADF] transition-colors cursor-pointer"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
