const questions = [
  {
    "id": 1,
    "question": "Node.js Runtime",
    "answer": [
      "Node.js runs JavaScript on V8 and provides server-side APIs.",
      "Its event-driven model is effective for I/O-heavy workloads, not CPU work that blocks the event loop."
    ]
  },
  {
    "id": 2,
    "question": "Event Loop",
    "answer": [
      "The event loop coordinates timers, I/O callbacks, polling, and other phases.",
      "Long synchronous work blocks progress and delays unrelated requests."
    ]
  },
  {
    "id": 3,
    "question": "Microtasks",
    "answer": [
      "Promise callbacks and queueMicrotask run as microtasks.",
      "Node also has process.nextTick; excessive nextTick work can starve I/O."
    ]
  },
  {
    "id": 4,
    "question": "Blocking Work",
    "answer": [
      "Synchronous CPU-heavy code blocks the main JavaScript thread.",
      "Move expensive computation to worker threads or a separate service when profiling justifies it."
    ]
  },
  {
    "id": 5,
    "question": "Streams",
    "answer": [
      "Streams process data incrementally instead of buffering the entire payload.",
      "Readable, writable, duplex, and transform streams cover common data flows."
    ]
  },
  {
    "id": 6,
    "question": "Backpressure",
    "answer": [
      "Backpressure slows a producer when a consumer cannot keep up.",
      "Use pipe/pipeline or respect write() returning false and wait for drain."
    ]
  },
  {
    "id": 7,
    "question": "Buffers",
    "answer": [
      "Buffer represents bytes and is used for binary data and I/O.",
      "Specify encodings deliberately and validate sizes when handling untrusted payloads."
    ]
  },
  {
    "id": 8,
    "question": "EventEmitter",
    "answer": [
      "EventEmitter provides named events with synchronous listener invocation.",
      "Remove listeners when their owner is disposed to prevent leaks and duplicate work."
    ]
  },
  {
    "id": 9,
    "question": "CommonJS and ESM",
    "answer": [
      "CommonJS uses require/module.exports; ESM uses import/export.",
      "Choose one module system consistently and account for package type and interop rules."
    ]
  },
  {
    "id": 10,
    "question": "Middleware",
    "answer": [
      "Middleware runs in request order and can inspect or change request/response state.",
      "In Express, call next(), send a response, or pass an error to next(error)."
    ]
  },
  {
    "id": 11,
    "question": "Error Handling",
    "answer": [
      "Use centralized error middleware and pass asynchronous failures into the request error pipeline.",
      "Return safe client messages while logging diagnostic details on the server."
    ]
  },
  {
    "id": 12,
    "question": "REST APIs",
    "answer": [
      "Design resources and HTTP methods around stable domain operations.",
      "Use appropriate status codes, validation, pagination, and consistent error shapes."
    ]
  },
  {
    "id": 13,
    "question": "Input Validation",
    "answer": [
      "Validate and normalize request data at the API boundary.",
      "Enforce schema, size, and business constraints before using values in queries or services."
    ]
  },
  {
    "id": 14,
    "question": "Authentication",
    "answer": [
      "Authentication establishes the caller's identity; authorization checks permitted actions.",
      "Protect tokens, validate expiry and signature, and avoid trusting client-provided roles."
    ]
  },
  {
    "id": 15,
    "question": "Sessions and JWTs",
    "answer": [
      "Server sessions store revocable session state; JWTs carry signed claims.",
      "Choose based on revocation, storage, scale, and operational needs; neither removes authorization checks."
    ]
  },
  {
    "id": 16,
    "question": "Environment Variables",
    "answer": [
      "Environment variables separate deployment configuration from source code.",
      "Validate required settings at startup and never commit credentials."
    ]
  },
  {
    "id": 17,
    "question": "Worker Threads",
    "answer": [
      "Worker threads run JavaScript in parallel for CPU-intensive tasks.",
      "They have communication and memory costs; reuse a pool instead of spawning one per request."
    ]
  },
  {
    "id": 18,
    "question": "Child Processes",
    "answer": [
      "Child processes run external commands or separate Node processes.",
      "Use argument arrays rather than shell-concatenated input and handle exit, errors, and output streams."
    ]
  },
  {
    "id": 19,
    "question": "Cluster and Scaling",
    "answer": [
      "Multiple processes can use multiple CPU cores and improve throughput.",
      "Use a process manager or platform orchestration and keep per-process state out of shared workflows."
    ]
  },
  {
    "id": 20,
    "question": "Graceful Shutdown",
    "answer": [
      "Stop accepting new work, finish or time out in-flight requests, then close dependencies.",
      "Handle termination signals and set a bounded shutdown deadline."
    ]
  },
  {
    "id": 21,
    "question": "Database Pooling",
    "answer": [
      "A pool reuses a bounded number of database connections.",
      "Release connections in finally blocks and size pools with database capacity in mind."
    ]
  },
  {
    "id": 22,
    "question": "Transactions",
    "answer": [
      "Transactions group related database operations into one atomic unit.",
      "Keep transactions short and handle rollback, retries, and isolation behavior explicitly."
    ]
  },
  {
    "id": 23,
    "question": "Caching",
    "answer": [
      "Cache frequently reused data when its freshness requirements are understood.",
      "Define TTL/invalidation and behavior on cache miss or cache outage."
    ]
  },
  {
    "id": 24,
    "question": "Rate Limiting",
    "answer": [
      "Rate limiting bounds request volume per user, key, or network source.",
      "Use a shared store for multiple instances and return a clear 429 response."
    ]
  },
  {
    "id": 25,
    "question": "CORS",
    "answer": [
      "CORS is a browser policy controlling cross-origin script access.",
      "Allow only trusted origins and methods; it is not authentication or server-side access control."
    ]
  },
  {
    "id": 26,
    "question": "Security Headers",
    "answer": [
      "Use security headers such as content security policy and frame restrictions where appropriate.",
      "Also validate input, parameterize queries, and keep dependencies updated."
    ]
  },
  {
    "id": 27,
    "question": "File Uploads",
    "answer": [
      "Enforce size and type limits and treat client filenames as untrusted.",
      "Store uploads outside executable paths and scan or process them safely."
    ]
  },
  {
    "id": 28,
    "question": "Logging",
    "answer": [
      "Log structured, request-correlated events with useful operational context.",
      "Redact credentials, tokens, and sensitive personal data."
    ]
  },
  {
    "id": 29,
    "question": "Testing",
    "answer": [
      "Unit-test business logic and integration-test routes and dependencies.",
      "Use deterministic fixtures and isolate external services in focused tests."
    ]
  },
  {
    "id": 30,
    "question": "Performance Profiling",
    "answer": [
      "Measure latency, CPU, memory, and event-loop delay before optimizing.",
      "Use profiles to find hot paths and load tests to validate capacity changes."
    ]
  }
];

export default questions;
