import { useEffect, useState } from "react";
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-python";
import "ace-builds/src-noconflict/theme-tomorrow_night_eighties";

export default function CodeModal({ solution, onClose }) {
  const [copied, setCopied] = useState(false);
  const [activeApproach, setActiveApproach] = useState(0);

  useEffect(() => {
    if (!solution) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [solution, onClose]);

  if (!solution) return null;

  const approaches = solution.approaches || [
    {
      name: "Primary Solution",
      description: solution.description,
      code: solution.code || "// No code snippet provided",
    },
  ];

  const currentApproach = approaches[activeApproach] || approaches[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(
      currentApproach.code || "// No code snippet provided",
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#FBF9F1] border border-[#E5E0D8] rounded-lg w-full max-w-3xl max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-b border-[#E5E0D8] flex items-start justify-between gap-3 bg-[#F7F4EA]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 px-2 py-0.5 min-w-0">
            <span className="px-1 py-0.5 rounded-md bg-[#E2703A]/12 text-[#C85A28] text-xs sm:text-sm font-bold uppercase tracking-wide whitespace-nowrap">
              {solution.language}
            </span>

            {solution.category && (
              <span className="text-xs sm:text-sm text-[#4A504D] font-medium whitespace-nowrap">
                {solution.category}
              </span>
            )}

            {solution.difficulty && (
              <span className="text-xs sm:text-sm text-[#6C726E] font-semibold whitespace-nowrap">
                {solution.difficulty}
              </span>
            )}

            {solution.src && (
              <span className="text-xs sm:text-sm text-[#8A908C] whitespace-nowrap">
                {solution.src}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#6C726E] hover:text-[#1A1C1A] hover:bg-[#E8E2D5] transition-colors cursor-pointer text-sm font-semibold"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Modal body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1C1A] leading-snug">
              {solution.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C625E] mt-1.5 leading-relaxed">
              {solution.description}
            </p>
          </div>

          {approaches.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {approaches.map((approach, index) => {
                const isSelected = activeApproach === index;
                return (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setActiveApproach(index)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#E2703A] text-white shadow-xs"
                        : "bg-[#F7F4EA] text-[#5C625E] border border-[#E5E0D8] hover:bg-[#EFEADF] hover:text-[#1A1C1A]"
                    }`}
                  >
                    {approach.name}
                  </button>
                );
              })}
            </div>
          )}

          {currentApproach.description && approaches.length > 1 && (
            <p className="text-sm text-[#4A504D] bg-[#F7F4EA] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-lg border border-[#E2703A] leading-relaxed">
              {currentApproach.description}
            </p>
          )}

          {/* Code viewer */}

          <div className="rounded-xl overflow-hidden border border-[#E5E0D8] [--ace-fs:13px] sm:[--ace-fs:16px]">
            <div className="flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-[#F7F4EA] border-b border-[#E5E0D8]">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#6C726E] truncate">
                Implementation Code
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-md text-xs sm:text-sm font-semibold bg-[#FBF9F1] hover:bg-[#EFEADF] text-[#1A1C1A] border border-[#E5E0D8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? "✓ Copied" : "Copy Code"}
              </button>
            </div>

            <div className="h-52.5 sm:h-75 w-full">
              <AceEditor
                mode={solution.language === "python" ? "python" : "javascript"}
                theme="tomorrow_night_eighties"
                value={currentApproach.code}
                name="code-editor-view"
                readOnly={true}
                showPrintMargin={false}
                showGutter={true}
                highlightActiveLine={true}
                width="100%"
                height="100%"
                setOptions={{
                  enableBasicAutocompletion: false,
                  enableLiveAutocompletion: false,
                  showLineNumbers: true,
                  tabSize: 2,
                  fontSize: "var(--ace-fs)",
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              />
            </div>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-[#E2703A] text-white text-sm font-semibold hover:bg-[#cf6230] transition-colors cursor-pointer"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
