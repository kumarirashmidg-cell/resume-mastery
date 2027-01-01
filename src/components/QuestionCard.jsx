function QuestionCard({ question, onSelect }) {
  return (
    <article className="min-w-0 bg-zinc-950">
      <h2>
        <button
          type="button"
          onClick={onSelect}
          className="flex h-full w-full items-center gap-3 px-2 py-4 text-left text-base font-semibold hover:bg-zinc-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        >
          <span className="min-w-0 flex-1 text-white">{question.question}</span>
        </button>
      </h2>
    </article>
  );
}

export default QuestionCard;
