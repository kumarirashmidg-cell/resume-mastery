function SubjectTabs({ subjects, selectedSubject, onSelectSubject }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white bg-zinc-950/95 px-2 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.375rem)] backdrop-blur">
      <nav
        aria-label="Interview subjects"
        className="mx-auto grid w-full max-w-3xl grid-cols-5 gap-1"
      >
        {subjects.map((subject) => {
          const isSelected = subject === selectedSubject;

          return (
            <button
              key={subject}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectSubject(subject)}
              className={`w-full min-w-0 rounded-md px-1 py-1 text-center text-lg font-semibold leading-tight sm:px-2 sm:text-md ${
                isSelected
                  ? "bg-blue-600 text-white"
                  : "text-white"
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
