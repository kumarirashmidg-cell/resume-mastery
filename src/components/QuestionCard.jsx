function QuestionCard({ question, number, isOpen, onToggle }) {
  const answerId = `answer-${question.id}`;

  return (
    <article className="border-b border-zinc-800 last:border-b-0">
      <h2>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-1 py-3 text-left text-base font-semibold hover:bg-zinc-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        >
          <span className="min-w-0 flex-1 text-zinc-200">{question.question}</span>
          <span
            aria-hidden="true"
            className={`shrink-0 text-zinc-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            ⌄
          </span>
        </button>
      </h2>
      {isOpen && (
        <div
          id={answerId}
          className="whitespace-pre-wrap px-2 pb-3 pl-1 text-base leading-6 text-white"
        >
          {question.answer}
        </div>
      )}
    </article>
  );
}

export default QuestionCard;
