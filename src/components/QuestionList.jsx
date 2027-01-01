import QuestionCard from "./QuestionCard.jsx";

function QuestionList({ questions, onSelectQuestion }) {
  const hasTwoColumns = questions.length > 17;

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800">
      <div
        className={
          hasTwoColumns
            ? "grid grid-cols-2 gap-px bg-zinc-800"
            : "divide-y divide-zinc-800"
        }
      >
        {questions.map((item) => (
          <QuestionCard
            key={item.id}
            question={item}
            onSelect={() => onSelectQuestion(item)}
          />
        ))}
      </div>
    </div>
  );
}

export default QuestionList;
