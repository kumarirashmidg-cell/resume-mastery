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
    <main className="mx-auto min-h-screen w-full max-w-3xl px-3 py-5 sm:px-5 sm:py-8">
      <header className="mb-5">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
          Interview preparation
        </p>
        <h1 className="mt-1 text-lg font-semibold text-zinc-100">
          Practice questions
        </h1>
      </header>

      <SubjectTabs
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSelectSubject={handleSubjectChange}
      />

      <section className="mt-4" aria-label={`${selectedSubject} questions`}>
        <QuestionList
          questions={questions[selectedSubject]}
          openQuestionId={openQuestionId}
          onToggleQuestion={(id) =>
            setOpenQuestionId((currentId) => (currentId === id ? null : id))
          }
        />
      </section>
    </main>
  );
}

export default App;
