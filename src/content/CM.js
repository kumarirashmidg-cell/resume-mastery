const questions = [
  {
    "id": 1,
    "question": "What is the Virtual DOM?",
    "answer": [
      "The Virtual DOM is a representation of the UI kept in memory.",
      "When state changes, React renders a new representation and compares it with the previous one.",
      "React applies the necessary updates to the browser DOM based on that comparison."
    ]
  },
  {
    "id": 2,
    "question": "What is useMemo used for?",
    "answer": [
      "useMemo caches a calculation result between renders.",
      "It recalculates the value when one of its dependencies changes.",
      "Use it for measured performance bottlenecks, not as a substitute for correct state or logic.",
      "Example:\nconst value = useMemo(() => calculate(items), [items]);"
    ]
  },
  {
    "id": 3,
    "question": "Why are keys important when rendering lists?",
    "answer": [
      "Keys give each sibling a stable identity so React can match items between renders.",
      "Stable keys help React update, insert, or remove the correct elements.",
      "Prefer stable data identifiers over array indexes when list order can change."
    ]
  }
];

export default questions;
