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
          className="flex w-full items-center gap-3 px-3 py-3 text-left text-sm hover:bg-zinc-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        >
          <span className="w-5 shrink-0 text-right text-xs tabular-nums text-zinc-500">
            {String(number).padStart(2, "0")}
          </span>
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
          className="whitespace-pre-wrap px-3 pb-3 pl-11 text-[13px] leading-6 text-zinc-400"
        >
          {question.answer}
        </div>
      )}
    </article>
  );
}

export default QuestionCard;
