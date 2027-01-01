import { useState } from "react";
import QuestionList from "./components/QuestionList.jsx";
import SubjectTabs from "./components/SubjectTabs.jsx";
import questions from "./data/questions.js";

const subjects = Object.keys(questions);

function App() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [openQuestionId, setOpenQuestionId] = useState(null);

  function handleSubjectChange(subject) {
    setSelectedSubject(subject);
    setOpenQuestionId(null);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-1 pt-0 pb-5">
      <section className="mt-4" aria-label={`${selectedSubject} questions`}>
        <QuestionList
          questions={questions[selectedSubject]}
          openQuestionId={openQuestionId}
          onToggleQuestion={(id) =>
            setOpenQuestionId((currentId) => (currentId === id ? null : id))
          }
        />
      </section>

      <SubjectTabs
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSelectSubject={handleSubjectChange}
      />
    </main>
  );
}

export default App;
