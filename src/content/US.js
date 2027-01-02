const questions = [
  {
    "id": 1,
    "question": "What is Next.js?",
    "answer": [
      {
        "type": "text",
        "content": "Next.js is a React framework with built-in routing and rendering options."
      },
      {
        "type": "text",
        "content": "Pages can be rendered on the server, at build time, or in the browser."
      },
      {
        "type": "text",
        "content": "It also provides features such as optimized assets and data-fetching conventions."
      }
    ]
  },
  {
    "id": 2,
    "question": "What is the difference between SSR and SSG?",
    "answer": [
      {
        "type": "text",
        "content": "Server-side rendering (SSR) generates a page for each request."
      },
      {
        "type": "text",
        "content": "Static site generation (SSG) generates pages ahead of time, usually during a build."
      },
      {
        "type": "text",
        "content": "SSR can reflect request-time data; SSG efficiently serves prebuilt pages when content does not need to be generated per request."
      }
    ]
  },
  {
    "id": 3,
    "question": "What are layouts in the App Router?",
    "answer": [
      {
        "type": "text",
        "content": "Layouts are shared UI wrappers for route segments."
      },
      {
        "type": "text",
        "content": "They preserve state and remain interactive during navigation between routes that use the same layout."
      },
      {
        "type": "text",
        "content": "Nested layouts provide progressively more specific page structure."
      }
    ]
  }
];

export default questions;
