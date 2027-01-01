import QuestionCard from "./QuestionCard.jsx";

function QuestionList({ questions, onSelectQuestion }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800">
      {questions.map((item) => (
        <QuestionCard
          key={item.id}
          question={item}
          onSelect={() => onSelectQuestion(item)}
        />
      ))}
    </div>
  );
}

export default QuestionList;
