import QuestionCard from "./QuestionCard.jsx";

function QuestionList({ questions, openQuestionId, onToggleQuestion }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800">
      {questions.map((item, index) => (
        <QuestionCard
          key={item.id}
          question={item}
          number={index + 1}
          isOpen={item.id === openQuestionId}
          onToggle={() => onToggleQuestion(item.id)}
        />
      ))}
    </div>
  );
}

export default QuestionList;
