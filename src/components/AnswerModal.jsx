function AnswerModal({ question, onClose }) {
  function getAnswerContent(point) {
    if (typeof point === "string") return point;
    return point?.content ?? point?.text ?? point?.value ?? "";
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="answer-modal-title"
      className="fixed inset-0 z-30 bg-zinc-950 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] sm:p-5 sm:pb-[calc(env(safe-area-inset-bottom)+1.25rem)]"
    >
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col bg-zinc-950 p-3 sm:p-5">
        <h2
          id="answer-modal-title"
          className="mb-4 shrink-0 text-lg font-semibold text-zinc-100"
        >
          {question.question}
        </h2>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <ul className="list-disc space-y-1 pl-5 text-md leading-6 text-white font-normal">
            {question.answer.map((point, index) => (
              <li
                key={`${question.id}-${index}`}
                className="whitespace-pre-wrap"
              >
                {typeof point === "object" && point?.type === "code" ? (
                  <pre className="my-1 w-fit max-w-full overflow-x-auto rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-xs leading-5 text-zinc-100">
                    {getAnswerContent(point)}
                  </pre>
                ) : (
                  getAnswerContent(point)
                )}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full shrink-0 rounded-md border border-gray-100 bg-zinc-800 px-4 py-2.5"
          >
            Close
          </button>
        </div>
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
