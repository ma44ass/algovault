import { useEffect, useState } from "react";

function readFiltersFromSearch(search) {
  const params = new URLSearchParams(search);
  const rawCat = params.get("cat") || "";

  const categories = rawCat
    ? [
        ...new Set(
          rawCat
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        ),
      ]
    : [];

  return {
    lang: params.get("lang")?.trim().toLowerCase() || "all",
    difficulty: params.get("diff")?.trim().toLowerCase() || "all",
    query: params.get("q") || "",
    categories,
  };
}

export function useUrlFilters() {
  const [initial] = useState(() =>
    readFiltersFromSearch(window.location.search),
  );

  const [selectedLanguage, setSelectedLanguage] = useState(initial.lang);
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    initial.difficulty,
  );
  const [searchQuery, setSearchQuery] = useState(initial.query);
  const [selectedCategories, setSelectedCategories] = useState(initial.categories);

  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedLanguage && selectedLanguage !== "all") {
      params.set("lang", selectedLanguage);
    }

    if (selectedDifficulty && selectedDifficulty !== "all") {
      params.set("diff", selectedDifficulty);
    }

    if (selectedCategories.length > 0) {
      params.set("cat", selectedCategories.join(","));
    }

    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }

    const queryString = params.toString();
    const nextUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState(null, "", nextUrl);
  }, [selectedLanguage, selectedDifficulty, selectedCategories, searchQuery]);

  useEffect(() => {
    const handlePopState = () => {
      const next = readFiltersFromSearch(window.location.search);
      setSelectedLanguage(next.lang);
      setSelectedDifficulty(next.difficulty);
      setSearchQuery(next.query);
      setSelectedCategories(next.categories);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleToggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  const handleResetFilters = () => {
    setSelectedLanguage("all");
    setSelectedDifficulty("all");
    setSelectedCategories([]);
    setSearchQuery("");
  };

  return {
    selectedLanguage,
    setSelectedLanguage,
    selectedDifficulty,
    setSelectedDifficulty,
    selectedCategories,
    setSelectedCategories,
    searchQuery,
    setSearchQuery,
    handleToggleCategory,
    handleResetFilters
  };
}
