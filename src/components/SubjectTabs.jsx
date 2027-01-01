function SubjectTabs({
  subjects,
  selectedSubject,
  onSelectSubject,
  isOpen,
  onOpen,
  onClose,
}) {
  const tabButtons = subjects.map((subject) => {
    const isSelected = subject === selectedSubject;

    return (
      <button
        key={subject}
        type="button"
        aria-pressed={isSelected}
        onClick={() => onSelectSubject(subject)}
        className={`min-h-10 w-full min-w-0 rounded-md px-1 py-1 text-center text-md font-semibold leading-tight sm:px-2 ${
          isSelected ? "bg-blue-600 text-white" : "text-white"
        }`}
      >
        {subject}
      </button>
    );
  });

  if (isOpen) {
    return (
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/80 p-3">
        <div
          id="subject-tabs-panel"
          role="dialog"
          aria-modal="true"
          aria-label="All subjects"
          className="w-full max-w-3xl rounded-xl border border-zinc-700 bg-zinc-950 p-3 shadow-xl"
        >
          <nav
            aria-label="Interview subjects"
            className="grid grid-cols-4 gap-1"
          >
            {tabButtons}
          </nav>
          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full rounded-md border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Close Tabs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-700 w-full bg-zinc-950/95 pb-[calc(env(safe-area-inset-bottom)+0.375rem)] backdrop-blur">
      <button
        type="button"
        aria-expanded={false}
        aria-controls="subject-tabs-panel"
        onClick={onOpen}
        className="mx-auto w-full rounded-md bg-zinc-800 px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-700"
      >
        All Tabs
      </button>
    </div>
  );
}

export default SubjectTabs;
