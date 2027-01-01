const questions = {
  JavaScript: [
    {
      id: 1,
      question: "What is a closure?",
      answer: [
        "A closure is a function bundled with references to variables from its surrounding lexical scope.",
        "It lets an inner function access those variables even after the outer function has returned.",
        "Example:\nfunction makeCounter() {\n  let count = 0;\n  return () => ++count;\n}",
      ],
    },
    {
      id: 2,
      question: "What is the difference between let, const, and var?",
      answer: [
        "let and const are block-scoped; var is function-scoped.",
        "A let binding can be reassigned. A const binding cannot be reassigned, though referenced objects can still be mutated.",
        "var declarations are hoisted and initialized to undefined; let and const remain in the temporal dead zone until declared.",
      ],
    },
    {
      id: 3,
      question: "How does the event loop work?",
      answer: [
        "JavaScript runs synchronous code on the call stack.",
        "The host environment handles asynchronous operations and queues callbacks when they complete.",
        "When the stack is clear, the event loop processes queued work. Promise callbacks (microtasks) run before the next task, such as a timer callback.",
      ],
    },
  ],
  "React JS": [
    {
      id: 1,
      question: "What is the Virtual DOM?",
      answer: [
        "The Virtual DOM is a representation of the UI kept in memory.",
        "When state changes, React renders a new representation and compares it with the previous one.",
        "React applies the necessary updates to the browser DOM based on that comparison.",
      ],
    },
    {
      id: 2,
      question: "What is useMemo used for?",
      answer: [
        "useMemo caches a calculation result between renders.",
        "It recalculates the value when one of its dependencies changes.",
        "Use it for measured performance bottlenecks, not as a substitute for correct state or logic.",
        "Example:\nconst value = useMemo(() => calculate(items), [items]);",
      ],
    },
    {
      id: 3,
      question: "Why are keys important when rendering lists?",
      answer: [
        "Keys give each sibling a stable identity so React can match items between renders.",
        "Stable keys help React update, insert, or remove the correct elements.",
        "Prefer stable data identifiers over array indexes when list order can change.",
      ],
    },
  ],
  "Next JS": [
    {
      id: 1,
      question: "What is Next.js?",
      answer: [
        "Next.js is a React framework with built-in routing and rendering options.",
        "Pages can be rendered on the server, at build time, or in the browser.",
        "It also provides features such as optimized assets and data-fetching conventions.",
      ],
    },
    {
      id: 2,
      question: "What is the difference between SSR and SSG?",
      answer: [
        "Server-side rendering (SSR) generates a page for each request.",
        "Static site generation (SSG) generates pages ahead of time, usually during a build.",
        "SSR can reflect request-time data; SSG efficiently serves prebuilt pages when content does not need to be generated per request.",
      ],
    },
    {
      id: 3,
      question: "What are layouts in the App Router?",
      answer: [
        "Layouts are shared UI wrappers for route segments.",
        "They preserve state and remain interactive during navigation between routes that use the same layout.",
        "Nested layouts provide progressively more specific page structure.",
      ],
    },
  ],
  "Node JS": [
    {
      id: 1,
      question: "What is Node.js?",
      answer: [
        "Node.js is a JavaScript runtime built on the V8 engine.",
        "It provides APIs for building server-side and command-line applications.",
        "Its event-driven, non-blocking I/O model helps handle asynchronous work.",
      ],
    },
    {
      id: 2,
      question: "What is the Node.js event loop?",
      answer: [
        "The event loop coordinates JavaScript execution with asynchronous work.",
        "It allows Node.js to handle I/O without blocking the main JavaScript thread.",
        "Callbacks and promise reactions are scheduled to run when their work is ready.",
      ],
    },
    {
      id: 3,
      question: "What is middleware in Express?",
      answer: [
        "Middleware is a function in the request-response pipeline.",
        "It can inspect or modify the request and response, or end the response.",
        "It can pass control to the next middleware by calling next().",
      ],
    },
  ],
  MongoDB: [
    {
      id: 1,
      question: "What is a document in MongoDB?",
      answer: [
        "A document is a BSON record made of field-value pairs.",
        "Documents are stored in collections and can contain nested documents and arrays.",
        "This structure allows related data to be represented together.",
      ],
    },
    {
      id: 2,
      question: "What is an index and when should you use one?",
      answer: [
        "An index stores selected field values in a structure that can speed up matching and sorting.",
        "Indexes use storage and make writes more expensive.",
        "Create indexes for common query patterns and verify their use with query plans.",
      ],
    },
    {
      id: 3,
      question: "What is the aggregation pipeline?",
      answer: [
        "The aggregation pipeline transforms documents through an ordered sequence of stages.",
        "$match filters documents, $group combines them, and $sort orders the results.",
      ],
    },
  ],
  "System Design": [
    {
      id: 1,
      question: "What is horizontal scaling?",
      answer: [
        "Horizontal scaling adds more machines or service instances to distribute work.",
        "It can increase capacity and resilience.",
        "It usually requires careful load balancing, coordination, and handling of shared state.",
      ],
    },
    {
      id: 2,
      question: "What is a load balancer?",
      answer: [
        "A load balancer distributes incoming requests across multiple servers.",
        "It can improve availability and resource utilization.",
        "Health checks can prevent unhealthy instances from receiving traffic.",
      ],
    },
    {
      id: 3,
      question: "When would you use a cache?",
      answer: [
        "Use a cache when frequently requested data is expensive to compute or fetch and can be reused.",
        "Plan cache expiration and invalidation.",
        "Consider consistency requirements and how the application handles a cache miss.",
      ],
    },
  ],
};

export default questions;
