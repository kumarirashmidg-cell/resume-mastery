import { useState } from "react";
import AnswerModal from "./components/AnswerModal.jsx";
import QuestionList from "./components/QuestionList.jsx";
import SubjectTabs from "./components/SubjectTabs.jsx";
import questions from "./data/questions.js";

const subjects = Object.keys(questions);
const tabRows = Math.ceil(subjects.length / 5);

function App() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  function handleSubjectChange(subject) {
    setSelectedSubject(subject);
    setSelectedQuestion(null);
  }

  return (
    <main
      style={{
        "--tabbar-space": `${tabRows * 42 + 24}px`,
      }}
      className="mx-auto min-h-screen w-full max-w-3xl px-1 pt-0 pb-[var(--tabbar-space)]"
    >
      <section className="mt-4" aria-label={`${selectedSubject} questions`}>
        <QuestionList
          questions={questions[selectedSubject]}
          onSelectQuestion={setSelectedQuestion}
        />
      </section>

      <SubjectTabs
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSelectSubject={handleSubjectChange}
      />
      {selectedQuestion && (
        <AnswerModal
          question={selectedQuestion}
          onClose={() => setSelectedQuestion(null)}
        />
      )}
    </main>
  );
}

export default App;
