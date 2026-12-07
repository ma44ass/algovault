export default function ShortcutHelp({isOpen, onToggle, onClose}){
    const shortcuts = [
        {key: "/", description : "Focus search bar"},
        {key: "?", description : "Toggle keyboard shortcut"},
        {key: "Esc", description : "close modal, drawer, or help"},
        { key: "R", description: "Reset all filters" }
    ];

return(
    <div className="fixed bottom-22 left-8 z-40">
        {isOpen && (
            <div
                role="dialog"
                aria-label="Keyboard shortcuts"
                className="mb-3 w-70 rounded-lg border border-[#E5E0D8] bg-[#FBF9F1] p-4 shadow-md">
                    <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-2 mb-3">
                        <span className="text-md font-semibold uppercase tracking-wide text-[#8A908C]">
                            Keyboard Shortcuts
                        </span>
                        <button 
                            type="button"
                            onClick={onClose}
                            aria-label="Close shortcuts help"
                            className="text-xs text-[#6C726E] hover:text-[#1A1C1A] cursor-pointer">
                                x
                        </button>
                    </div>

                    <ul className="space-y-2.5">
                        {shortcuts.map(({key,description}) => (
                            <li
                                key={key}
                                className="flex items-center justify-between text-md text-[#1A1C1A]"
                            >
                                <span className="text-[#6C726E]">{description}</span>
                                <kbd className="rounded border border-[#E5E0D8] bg-[#F0ECE1] px-2 py-0.5 font-mono text-[13px] font-semibold text-[#1A1C1A]">{key}</kbd>
                            </li>
                        ))}
                    </ul>
            </div>
        )}

        <div className="flex justify-end">
            <button 
                type="button"
                onClick={onToggle}
                aria-label="Keyboard shortcuts help"
                aria-expanded={isOpen}
                title="Keyboard shortcuts (?)"
                className={`fixed bottom-20 left-6 z-30 h-10 w-10 rounded-full border text-md font-semibold shadow-sm transition-all cursor-pointer flex items-center justify-center ${
                    isOpen 
                    ? "border-[#E2703A] bg-[#E2703A] text-white"
                    : "border-[#E5E0D8] bg-[#F7F4EA] text-[#1A1C1A] hover:border-[#E2703A] hover:bg-[#EFEADF]"
                }`} >
                    ?
            </button>
        </div>






    </div>
)   
}

