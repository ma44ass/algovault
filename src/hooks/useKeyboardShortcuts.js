import { useEffect, useRef } from "react";

export function useKeyboardShortcuts({
    shortcutsOpen,setShortcutsOpen,sidebarOpen,setSidebarOpen,onResetFilters
}){
    const searchInputRef = useRef(null);

    useEffect(() => {
  const handleKeyDown = (e) => {
    const isTyping = document.activeElement === searchInputRef.current;

     /*Escape key*/
    if(e.key === "Escape"){
     if(shortcutsOpen){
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
      onResetFilters();
    }
  }

  window.addEventListener("keydown", handleKeyDown);
  return() => window.removeEventListener("keydown", handleKeyDown);
  },[shortcutsOpen,setShortcutsOpen,sidebarOpen,setSidebarOpen,onResetFilters]);

  return { searchInputRef };
}