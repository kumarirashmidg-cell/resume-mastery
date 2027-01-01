const questions = [
  {
    "id": 1,
    "question": "What is Node.js?",
    "answer": [
      "Node.js is a JavaScript runtime built on the V8 engine.",
      "It provides APIs for building server-side and command-line applications.",
      "Its event-driven, non-blocking I/O model helps handle asynchronous work."
    ]
  },
  {
    "id": 2,
    "question": "What is the Node.js event loop?",
    "answer": [
      "The event loop coordinates JavaScript execution with asynchronous work.",
      "It allows Node.js to handle I/O without blocking the main JavaScript thread.",
      "Callbacks and promise reactions are scheduled to run when their work is ready."
    ]
  },
  {
    "id": 3,
    "question": "What is middleware in Express?",
    "answer": [
      "Middleware is a function in the request-response pipeline.",
      "It can inspect or modify the request and response, or end the response.",
      "It can pass control to the next middleware by calling next()."
    ]
  }
];

export default questions;
