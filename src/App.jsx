import { useState, lazy, Suspense } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import SolutionGrid from "./components/SolutionGrid";
const CodeModal = lazy(() => import("./components/CodeModal"));
import ShortcutsHelp from "./components/ShortcutsHelp";

import solutions from "./data/solutions.json";

import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useUrlFilters } from "./hooks/useUrlFilters";

export default function App() {
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const {
    selectedLanguage,
    setSelectedLanguage,
    selectedDifficulty,
    setSelectedDifficulty,
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    handleToggleCategory,
    handleResetFilters,
  } = useUrlFilters();

  const { searchInputRef } = useKeyboardShortcuts({
    shortcutsOpen,
    setShortcutsOpen,
    sidebarOpen,
    setSidebarOpen,
    onResetFilters: handleResetFilters,
  });

  const totalSolutions = solutions.length;

  return (
    <div className="min-h-screen bg-[#FBF9F1] text-[#2C302E] font-sans flex">
      <Sidebar
        solutions={solutions}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
        onClearCategories={() => setSelectedCategories([])}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          onOpenSidebar={() => setSidebarOpen(true)}
          activeFilterCount={selectedCategories.length}
          searchInputRef={searchInputRef}
        />

        <div className="p-8 overflow-y-auto">
          <HeroBanner totalSolutions={totalSolutions} solutions={solutions} />

          <SolutionGrid
            key={`${selectedLanguage}-${searchQuery}-${selectedDifficulty}-${JSON.stringify(selectedCategories)}`}
            solutions={solutions}
            selectedLanguage={selectedLanguage}
            selectedDifficulty={selectedDifficulty}
            searchQuery={searchQuery}
            selectedCategories={selectedCategories}
            onOpenModal={(solution) => setSelectedSolution(solution)}
            onResetFilters={handleResetFilters}
          />
        </div>
      </main>

      {selectedSolution && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 text-lg font-semibold text-white">
              Loading editor...
            </div>
          }
        >
          <CodeModal
            key={selectedSolution ? selectedSolution.id : "closed"}
            solution={selectedSolution}
            onClose={() => setSelectedSolution(null)}
          />
        </Suspense>
      )}

      <ShortcutsHelp
        isOpen={shortcutsOpen}
        onToggle={() => setShortcutsOpen((prev) => !prev)}
        onClose={() => setShortcutsOpen(false)}
      />
    </div>
  );
}
