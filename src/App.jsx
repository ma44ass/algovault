import { useRef, useState,useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import SolutionGrid from "./components/SolutionGrid";
import CodeModal from "./components/CodeModal";
import ShortcutsHelp from "./components/ShortcutsHelp";

import solutions from "./data/solutions.json";

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const searchInputRef = useRef(null);

  const totalSolutions = solutions.length;

  const handleToggleCategory = (category) => {
    setSelectedCategories((prev) =>
    prev.includes(category) 
     ? prev.filter((item) => item !== category)
     : [...prev,category]
    );
  }

  const handleResetFilters = () => {
    setSelectedLanguage("all");
    setSelectedDifficulty("all");
    setSelectedCategories([]);
    setSearchQuery("");
  }

useEffect(() => {
  const handleKeyDown = (e) => {
    console.log("key:", e.key, "target:", e.target?.tagName);

    const isTyping = document.activeElement === searchInputRef.current;

     /*Escape key*/
    if(e.key === "Escape"){
      if(selectedSolution){
        setSelectedSolution(null)
      } else if(shortcutsOpen){
        setShortcutsOpen(false)
      } else if(sidebarOpen){
        setSidebarOpen(false)
      }
      return;
    }

    if(isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

    /* / , ? and r keys*/
    if(e.key === "/"){
      e.preventDefault();
      setShortcutsOpen(false);
      searchInputRef.current?.focus();
    } else if (e.key === "?"){
      e.preventDefault();
      setShortcutsOpen((prev) => !prev)
    } else if(e.key.toLowerCase()=== "r"){
      e.preventDefault();
      if (
        document.activeElement instanceof HTMLElement &&
        document.activeElement !== searchInputRef.current
      ) {
        document.activeElement.blur();
      }
      handleResetFilters();
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return() => window.removeEventListener("keydown", handleKeyDown);
  },[selectedSolution, shortcutsOpen, sidebarOpen])

  return (
    <div className="min-h-screen bg-[#FBF9F1] text-[#2C302E] font-sans flex">
      <Sidebar
        solutions={solutions}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
        onClearCategories={()=> setSelectedCategories([])}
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

      <CodeModal
        key={selectedSolution ? selectedSolution.id : "closed"}
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
      />

      <ShortcutsHelp
  isOpen={shortcutsOpen}
  onToggle={() => setShortcutsOpen((prev) => !prev)}
  onClose={() => setShortcutsOpen(false)}
/>
    </div>
  );
}
