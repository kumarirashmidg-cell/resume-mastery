import { useState } from "react";
import AnswerModal from "./components/AnswerModal.jsx";
import QuestionList from "./components/QuestionList.jsx";
import SubjectTabs from "./components/SubjectTabs.jsx";
import questions from "./data/questions.js";

const subjects = Object.keys(questions);

function App() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [areTabsOpen, setAreTabsOpen] = useState(false);

  function handleSubjectChange(subject) {
    setSelectedSubject(subject);
    setSelectedQuestion(null);
    setAreTabsOpen(false);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-1 pt-0 pb-16">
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
        isOpen={areTabsOpen}
        onOpen={() => setAreTabsOpen(true)}
        onClose={() => setAreTabsOpen(false)}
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
