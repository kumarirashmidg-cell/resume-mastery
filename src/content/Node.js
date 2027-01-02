const questions = [
  {
    "id": 1,
    "question": "Node.js Runtime",
    "answer": [
      {
        "type": "text",
        "content": "Node.js runs JavaScript on V8 and provides server-side APIs."
      },
      {
        "type": "text",
        "content": "Its event-driven model is effective for I/O-heavy workloads, not CPU work that blocks the event loop."
      }
    ]
  },
  {
    "id": 2,
    "question": "Event Loop",
    "answer": [
      {
        "type": "text",
        "content": "The event loop coordinates timers, I/O callbacks, polling, and other phases."
      },
      {
        "type": "text",
        "content": "Long synchronous work blocks progress and delays unrelated requests."
      }
    ]
  },
  {
    "id": 3,
    "question": "Microtasks",
    "answer": [
      {
        "type": "text",
        "content": "Promise callbacks and queueMicrotask run as microtasks."
      },
      {
        "type": "text",
        "content": "Node also has process.nextTick; excessive nextTick work can starve I/O."
      }
    ]
  },
  {
    "id": 4,
    "question": "Blocking Work",
    "answer": [
      {
        "type": "text",
        "content": "Synchronous CPU-heavy code blocks the main JavaScript thread."
      },
      {
        "type": "text",
        "content": "Move expensive computation to worker threads or a separate service when profiling justifies it."
      }
    ]
  },
  {
    "id": 5,
    "question": "Streams",
    "answer": [
      {
        "type": "text",
        "content": "Streams process data incrementally instead of buffering the entire payload."
      },
      {
        "type": "text",
        "content": "Readable, writable, duplex, and transform streams cover common data flows."
      }
    ]
  },
  {
    "id": 6,
    "question": "Backpressure",
    "answer": [
      {
        "type": "text",
        "content": "Backpressure slows a producer when a consumer cannot keep up."
      },
      {
        "type": "text",
        "content": "Use pipe/pipeline or respect write() returning false and wait for drain."
      }
    ]
  },
  {
    "id": 7,
    "question": "Buffers",
    "answer": [
      {
        "type": "text",
        "content": "Buffer represents bytes and is used for binary data and I/O."
      },
      {
        "type": "text",
        "content": "Specify encodings deliberately and validate sizes when handling untrusted payloads."
      }
    ]
  },
  {
    "id": 8,
    "question": "EventEmitter",
    "answer": [
      {
        "type": "text",
        "content": "EventEmitter provides named events with synchronous listener invocation."
      },
      {
        "type": "text",
        "content": "Remove listeners when their owner is disposed to prevent leaks and duplicate work."
      }
    ]
  },
  {
    "id": 9,
    "question": "CommonJS and ESM",
    "answer": [
      {
        "type": "text",
        "content": "CommonJS uses require/module.exports; ESM uses import/export."
      },
      {
        "type": "text",
        "content": "Choose one module system consistently and account for package type and interop rules."
      }
    ]
  },
  {
    "id": 10,
    "question": "Middleware",
    "answer": [
      {
        "type": "text",
        "content": "Middleware runs in request order and can inspect or change request/response state."
      },
      {
        "type": "text",
        "content": "In Express, call next(), send a response, or pass an error to next(error)."
      }
    ]
  },
  {
    "id": 11,
    "question": "Error Handling",
    "answer": [
      {
        "type": "text",
        "content": "Use centralized error middleware and pass asynchronous failures into the request error pipeline."
      },
      {
        "type": "text",
        "content": "Return safe client messages while logging diagnostic details on the server."
      }
    ]
  },
  {
    "id": 12,
    "question": "REST APIs",
    "answer": [
      {
        "type": "text",
        "content": "Design resources and HTTP methods around stable domain operations."
      },
      {
        "type": "text",
        "content": "Use appropriate status codes, validation, pagination, and consistent error shapes."
      }
    ]
  },
  {
    "id": 13,
    "question": "Input Validation",
    "answer": [
      {
        "type": "text",
        "content": "Validate and normalize request data at the API boundary."
      },
      {
        "type": "text",
        "content": "Enforce schema, size, and business constraints before using values in queries or services."
      }
    ]
  },
  {
    "id": 14,
    "question": "Authentication",
    "answer": [
      {
        "type": "text",
        "content": "Authentication establishes the caller's identity; authorization checks permitted actions."
      },
      {
        "type": "text",
        "content": "Protect tokens, validate expiry and signature, and avoid trusting client-provided roles."
      }
    ]
  },
  {
    "id": 15,
    "question": "Sessions and JWTs",
    "answer": [
      {
        "type": "text",
        "content": "Server sessions store revocable session state; JWTs carry signed claims."
      },
      {
        "type": "text",
        "content": "Choose based on revocation, storage, scale, and operational needs; neither removes authorization checks."
      }
    ]
  },
  {
    "id": 16,
    "question": "Environment Variables",
    "answer": [
      {
        "type": "text",
        "content": "Environment variables separate deployment configuration from source code."
      },
      {
        "type": "text",
        "content": "Validate required settings at startup and never commit credentials."
      }
    ]
  },
  {
    "id": 17,
    "question": "Worker Threads",
    "answer": [
      {
        "type": "text",
        "content": "Worker threads run JavaScript in parallel for CPU-intensive tasks."
      },
      {
        "type": "text",
        "content": "They have communication and memory costs; reuse a pool instead of spawning one per request."
      }
    ]
  },
  {
    "id": 18,
    "question": "Child Processes",
    "answer": [
      {
        "type": "text",
        "content": "Child processes run external commands or separate Node processes."
      },
      {
        "type": "text",
        "content": "Use argument arrays rather than shell-concatenated input and handle exit, errors, and output streams."
      }
    ]
  },
  {
    "id": 19,
    "question": "Cluster and Scaling",
    "answer": [
      {
        "type": "text",
        "content": "Multiple processes can use multiple CPU cores and improve throughput."
      },
      {
        "type": "text",
        "content": "Use a process manager or platform orchestration and keep per-process state out of shared workflows."
      }
    ]
  },
  {
    "id": 20,
    "question": "Graceful Shutdown",
    "answer": [
      {
        "type": "text",
        "content": "Stop accepting new work, finish or time out in-flight requests, then close dependencies."
      },
      {
        "type": "text",
        "content": "Handle termination signals and set a bounded shutdown deadline."
      }
    ]
  },
  {
    "id": 21,
    "question": "Database Pooling",
    "answer": [
      {
        "type": "text",
        "content": "A pool reuses a bounded number of database connections."
      },
      {
        "type": "text",
        "content": "Release connections in finally blocks and size pools with database capacity in mind."
      }
    ]
  },
  {
    "id": 22,
    "question": "Transactions",
    "answer": [
      {
        "type": "text",
        "content": "Transactions group related database operations into one atomic unit."
      },
      {
        "type": "text",
        "content": "Keep transactions short and handle rollback, retries, and isolation behavior explicitly."
      }
    ]
  },
  {
    "id": 23,
    "question": "Caching",
    "answer": [
      {
        "type": "text",
        "content": "Cache frequently reused data when its freshness requirements are understood."
      },
      {
        "type": "text",
        "content": "Define TTL/invalidation and behavior on cache miss or cache outage."
      }
    ]
  },
  {
    "id": 24,
    "question": "Rate Limiting",
    "answer": [
      {
        "type": "text",
        "content": "Rate limiting bounds request volume per user, key, or network source."
      },
      {
        "type": "text",
        "content": "Use a shared store for multiple instances and return a clear 429 response."
      }
    ]
  },
  {
    "id": 25,
    "question": "CORS",
    "answer": [
      {
        "type": "text",
        "content": "CORS is a browser policy controlling cross-origin script access."
      },
      {
        "type": "text",
        "content": "Allow only trusted origins and methods; it is not authentication or server-side access control."
      }
    ]
  },
  {
    "id": 26,
    "question": "Security Headers",
    "answer": [
      {
        "type": "text",
        "content": "Use security headers such as content security policy and frame restrictions where appropriate."
      },
      {
        "type": "text",
        "content": "Also validate input, parameterize queries, and keep dependencies updated."
      }
    ]
  },
  {
    "id": 27,
    "question": "File Uploads",
    "answer": [
      {
        "type": "text",
        "content": "Enforce size and type limits and treat client filenames as untrusted."
      },
      {
        "type": "text",
        "content": "Store uploads outside executable paths and scan or process them safely."
      }
    ]
  },
  {
    "id": 28,
    "question": "Logging",
    "answer": [
      {
        "type": "text",
        "content": "Log structured, request-correlated events with useful operational context."
      },
      {
        "type": "text",
        "content": "Redact credentials, tokens, and sensitive personal data."
      }
    ]
  },
  {
    "id": 29,
    "question": "Testing",
    "answer": [
      {
        "type": "text",
        "content": "Unit-test business logic and integration-test routes and dependencies."
      },
      {
        "type": "text",
        "content": "Use deterministic fixtures and isolate external services in focused tests."
      }
    ]
  },
  {
    "id": 30,
    "question": "Performance Profiling",
    "answer": [
      {
        "type": "text",
        "content": "Measure latency, CPU, memory, and event-loop delay before optimizing."
      },
      {
        "type": "text",
        "content": "Use profiles to find hot paths and load tests to validate capacity changes."
      }
    ]
  }
];

export default questions;
