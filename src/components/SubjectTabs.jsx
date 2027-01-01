function SubjectTabs({ subjects, selectedSubject, onSelectSubject }) {
  return (
    <nav
      aria-label="Interview subjects"
      className="scrollbar-none -mx-3 flex gap-1 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0"
    >
      {subjects.map((subject) => {
        const isSelected = subject === selectedSubject;

        return (
          <button
            key={subject}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectSubject(subject)}
            className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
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
  );
}

export default SubjectTabs;
