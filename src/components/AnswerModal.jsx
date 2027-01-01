function AnswerModal({ question, onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="answer-modal-title"
      className="fixed inset-x-0 top-0 bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-10 bg-zinc-950/90 p-3 sm:p-1"
    >
      <div className="mx-auto flex h-full max-w-3xl flex-col rounded-xl border border-zinc-800 bg-zinc-950 p-1 shadow-xl sm:p-1">
        <h2
          id="answer-modal-title"
          className="mb-4 shrink-0 text-lg font-bold text-zinc-100"
        >
          {question.question}
        </h2>
        <ul className="min-h-0 flex-1 list-disc space-y-3 overflow-y-auto pl-5 text-md leading-6 text-white font-semibold">
          {question.answer.map((point, index) => (
            <li key={`${question.id}-${index}`} className="whitespace-pre-wrap">
              {point}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full shrink-0 rounded-md bg-zinc-800 px-4 py-2.5 border border-gray-100"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default AnswerModal;
