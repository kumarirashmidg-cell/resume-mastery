function SubjectTabs({ subjects, selectedSubject, onSelectSubject }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-zinc-800 bg-zinc-950/95 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] backdrop-blur">
      <nav
        aria-label="Interview subjects"
        className="scrollbar-none mx-auto flex w-full max-w-3xl touch-pan-x gap-1 overflow-x-auto overscroll-x-contain px-3 pb-1 sm:px-5"
      >
        {subjects.map((subject) => {
          const isSelected = subject === selectedSubject;

          return (
            <button
              key={subject}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectSubject(subject)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-base font-medium transition-colors ${
                isSelected
                  ? "bg-blue-600 text-white"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              }`}
            >
              {subject}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default SubjectTabs;
