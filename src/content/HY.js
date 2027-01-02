const questions = [
  {
    "id": 1,
    "question": "What is Node.js?",
    "answer": [
      {
        "type": "text",
        "content": "Node.js is a JavaScript runtime built on the V8 engine."
      },
      {
        "type": "text",
        "content": "It provides APIs for building server-side and command-line applications."
      },
      {
        "type": "text",
        "content": "Its event-driven, non-blocking I/O model helps handle asynchronous work."
      }
    ]
  },
  {
    "id": 2,
    "question": "What is the Node.js event loop?",
    "answer": [
      {
        "type": "text",
        "content": "The event loop coordinates JavaScript execution with asynchronous work."
      },
      {
        "type": "text",
        "content": "It allows Node.js to handle I/O without blocking the main JavaScript thread."
      },
      {
        "type": "text",
        "content": "Callbacks and promise reactions are scheduled to run when their work is ready."
      }
    ]
  },
  {
    "id": 3,
    "question": "What is middleware in Express?",
    "answer": [
      {
        "type": "text",
        "content": "Middleware is a function in the request-response pipeline."
      },
      {
        "type": "text",
        "content": "It can inspect or modify the request and response, or end the response."
      },
      {
        "type": "text",
        "content": "It can pass control to the next middleware by calling next()."
      }
    ]
  }
];

export default questions;
