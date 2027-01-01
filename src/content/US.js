const questions = [
  {
    "id": 1,
    "question": "What is Next.js?",
    "answer": [
      "Next.js is a React framework with built-in routing and rendering options.",
      "Pages can be rendered on the server, at build time, or in the browser.",
      "It also provides features such as optimized assets and data-fetching conventions."
    ]
  },
  {
    "id": 2,
    "question": "What is the difference between SSR and SSG?",
    "answer": [
      "Server-side rendering (SSR) generates a page for each request.",
      "Static site generation (SSG) generates pages ahead of time, usually during a build.",
      "SSR can reflect request-time data; SSG efficiently serves prebuilt pages when content does not need to be generated per request."
    ]
  },
  {
    "id": 3,
    "question": "What are layouts in the App Router?",
    "answer": [
      "Layouts are shared UI wrappers for route segments.",
      "They preserve state and remain interactive during navigation between routes that use the same layout.",
      "Nested layouts provide progressively more specific page structure."
    ]
  }
];

export default questions;
