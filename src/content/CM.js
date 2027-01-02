const questions = [
  {
    "id": 1,
    "question": "What is the Virtual DOM?",
    "answer": [
      {
        "type": "text",
        "content": "The Virtual DOM is a representation of the UI kept in memory."
      },
      {
        "type": "text",
        "content": "When state changes, React renders a new representation and compares it with the previous one."
      },
      {
        "type": "text",
        "content": "React applies the necessary updates to the browser DOM based on that comparison."
      }
    ]
  },
  {
    "id": 2,
    "question": "What is useMemo used for?",
    "answer": [
      {
        "type": "text",
        "content": "useMemo caches a calculation result between renders."
      },
      {
        "type": "text",
        "content": "It recalculates the value when one of its dependencies changes."
      },
      {
        "type": "text",
        "content": "Use it for measured performance bottlenecks, not as a substitute for correct state or logic."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const value = useMemo(() => calculate(items), [items]);"
      }
    ]
  },
  {
    "id": 3,
    "question": "Why are keys important when rendering lists?",
    "answer": [
      {
        "type": "text",
        "content": "Keys give each sibling a stable identity so React can match items between renders."
      },
      {
        "type": "text",
        "content": "Stable keys help React update, insert, or remove the correct elements."
      },
      {
        "type": "text",
        "content": "Prefer stable data identifiers over array indexes when list order can change."
      }
    ]
  }
];

export default questions;
