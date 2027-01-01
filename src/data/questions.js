const questions = {
  JavaScript: [
    {
      id: 1,
      question: "What is a closure?",
      answer:
        "A closure is a function bundled with references to variables from its surrounding lexical scope. It lets an inner function continue to access those variables after the outer function has returned.\n\nExample:\nfunction makeCounter() {\n  let count = 0;\n  return () => ++count;\n}",
    },
    {
      id: 2,
      question: "What is the difference between let, const, and var?",
      answer:
        "let and const are block-scoped; var is function-scoped. A let binding can be reassigned, while a const binding cannot be reassigned (though referenced objects can still be mutated). var declarations are hoisted and initialized to undefined; let and const remain in the temporal dead zone until declared.",
    },
    {
      id: 3,
      question: "How does the event loop work?",
      answer:
        "JavaScript runs synchronous code on the call stack. Async operations are handled by the host environment; when they complete, their callbacks are queued. The event loop runs queued work when the stack is clear. Promise callbacks (microtasks) are processed before the next task such as a timer callback.",
    },
  ],
  "React JS": [
    {
      id: 1,
      question: "What is the Virtual DOM?",
      answer:
        "The Virtual DOM is a representation of the UI kept in memory. When state changes, React renders a new representation, compares it with the previous one, and applies the necessary updates to the browser DOM.",
    },
    {
      id: 2,
      question: "What is useMemo used for?",
      answer:
        "useMemo caches the result of a calculation between renders and recalculates it when one of its dependencies changes. Use it for measured performance bottlenecks, not as a substitute for correct state or logic.\n\nconst value = useMemo(() => calculate(items), [items]);",
    },
    {
      id: 3,
      question: "Why are keys important when rendering lists?",
      answer:
        "Keys give each sibling a stable identity so React can match items between renders. This helps React update, insert, or remove the correct elements. Prefer stable data identifiers over array indexes when list order can change.",
    },
  ],
  "Next JS": [
    {
      id: 1,
      question: "What is Next.js?",
      answer:
        "Next.js is a React framework that provides routing and options for rendering pages on the server, at build time, or in the browser, along with features such as optimized assets and data-fetching conventions.",
    },
    {
      id: 2,
      question: "What is the difference between SSR and SSG?",
      answer:
        "Server-side rendering (SSR) generates a page for each request. Static site generation (SSG) generates pages ahead of time, usually during a build. SSR can reflect request-time data; SSG can serve prebuilt pages efficiently when the content does not need to be generated per request.",
    },
    {
      id: 3,
      question: "What are layouts in the App Router?",
      answer:
        "Layouts are shared UI wrappers for route segments. They preserve state and remain interactive during navigation between routes that use the same layout, while nested layouts can provide progressively more specific page structure.",
    },
  ],
  "Node JS": [
    {
      id: 1,
      question: "What is Node.js?",
      answer:
        "Node.js is a JavaScript runtime built on the V8 engine. It provides APIs for building server-side and command-line applications, including an event-driven, non-blocking I/O model.",
    },
    {
      id: 2,
      question: "What is the Node.js event loop?",
      answer:
        "The event loop coordinates JavaScript execution with asynchronous work. It allows Node.js to handle I/O without blocking the main JavaScript thread while callbacks and promise reactions are scheduled for execution.",
    },
    {
      id: 3,
      question: "What is middleware in Express?",
      answer:
        "Middleware is a function in the request-response pipeline. It can inspect or modify the request and response, end the response, or pass control to the next middleware with next().",
    },
  ],
  MongoDB: [
    {
      id: 1,
      question: "What is a document in MongoDB?",
      answer:
        "A document is a BSON record made of field-value pairs. Documents are stored in collections and can contain nested documents and arrays, allowing related data to be represented together.",
    },
    {
      id: 2,
      question: "What is an index and when should you use one?",
      answer:
        "An index stores selected field values in a structure that can speed up matching and sorting. Indexes add storage and make writes more expensive, so create them for common query patterns and verify their use with query plans.",
    },
    {
      id: 3,
      question: "What is the aggregation pipeline?",
      answer:
        "The aggregation pipeline transforms documents through an ordered sequence of stages. For example, $match filters documents, $group combines them, and $sort orders the results.",
    },
  ],
  "System Design": [
    {
      id: 1,
      question: "What is horizontal scaling?",
      answer:
        "Horizontal scaling adds more machines or service instances to distribute work. It can increase capacity and resilience, but usually requires careful load balancing, coordination, and handling of shared state.",
    },
    {
      id: 2,
      question: "What is a load balancer?",
      answer:
        "A load balancer distributes incoming requests across multiple servers. It can improve availability and resource utilization, and may perform health checks so unhealthy instances stop receiving traffic.",
    },
    {
      id: 3,
      question: "When would you use a cache?",
      answer:
        "A cache is useful when frequently requested data is expensive to compute or fetch and can be reused. Consider expiration, invalidation, consistency requirements, and what the application should do when cached data is missing.",
    },
  ],
};

export default questions;
