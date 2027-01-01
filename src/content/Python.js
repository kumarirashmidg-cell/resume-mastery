const questions = [
  {
    "id": 1,
    "question": "Built-in Collections",
    "answer": [
      "list is mutable and ordered; tuple is immutable; set holds unique values; dict maps keys to values.",
      "Choose based on mutation, ordering, membership, and lookup needs."
    ]
  },
  {
    "id": 2,
    "question": "Mutable and Immutable",
    "answer": [
      "Lists and dictionaries are mutable; strings, numbers, and tuples are immutable containers.",
      "A tuple may still contain mutable objects, so immutability is not always deep."
    ]
  },
  {
    "id": 3,
    "question": "Shallow and Deep Copy",
    "answer": [
      "A shallow copy creates a new outer container but shares nested references.",
      "deepcopy recursively copies supported objects and must be used carefully with custom resources."
    ]
  },
  {
    "id": 4,
    "question": "*args and **kwargs",
    "answer": [
      "*args collects extra positional arguments into a tuple.",
      "**kwargs collects extra keyword arguments into a dictionary; explicit parameters improve API clarity."
    ]
  },
  {
    "id": 5,
    "question": "LEGB Scope",
    "answer": [
      "Name lookup checks Local, Enclosing, Global, then Built-in scopes.",
      "global and nonlocal alter assignment targets; prefer clear return values and state ownership."
    ]
  },
  {
    "id": 6,
    "question": "Decorators",
    "answer": [
      "A decorator wraps or transforms a function or class.",
      "functools.wraps preserves useful metadata when writing a function wrapper."
    ]
  },
  {
    "id": 7,
    "question": "Generators",
    "answer": [
      "A generator yields values lazily and suspends between yields.",
      "It can reduce memory use for large or streaming datasets."
    ]
  },
  {
    "id": 8,
    "question": "Iterators",
    "answer": [
      "An iterator implements __iter__ and __next__ and raises StopIteration when exhausted.",
      "An iterable can create an iterator; many iterables can be traversed more than once."
    ]
  },
  {
    "id": 9,
    "question": "Comprehensions",
    "answer": [
      "Comprehensions build collections with a compact mapping and optional filtering expression.",
      "Avoid deeply nested comprehensions when an explicit loop is clearer."
    ]
  },
  {
    "id": 10,
    "question": "Context Managers",
    "answer": [
      "A context manager manages setup and cleanup around a with block.",
      "Use contextlib or implement __enter__/__exit__ to release files, locks, or transactions reliably."
    ]
  },
  {
    "id": 11,
    "question": "Exceptions",
    "answer": [
      "Catch specific exceptions you can handle and let unexpected failures surface.",
      "Use finally or context managers for cleanup, and preserve the original exception context."
    ]
  },
  {
    "id": 12,
    "question": "GIL",
    "answer": [
      "In standard CPython builds, the GIL limits simultaneous execution of Python bytecode by threads.",
      "Threads still help with I/O-bound concurrency; CPU-bound parallel work may use processes or native code."
    ]
  },
  {
    "id": 13,
    "question": "Threading and Multiprocessing",
    "answer": [
      "Threads share memory and suit many I/O tasks; processes provide separate interpreters and memory.",
      "Choose based on workload, coordination cost, and deployment constraints."
    ]
  },
  {
    "id": 14,
    "question": "asyncio",
    "answer": [
      "asyncio runs cooperative asynchronous tasks, commonly for I/O concurrency.",
      "An await yields control; blocking calls in the event loop stall other tasks."
    ]
  },
  {
    "id": 15,
    "question": "Tasks and Coroutines",
    "answer": [
      "Calling an async function creates a coroutine; scheduling it as a task lets the event loop run it.",
      "Cancel and await task cleanup when shutting down or abandoning work."
    ]
  },
  {
    "id": 16,
    "question": "Type Hints",
    "answer": [
      "Type hints document expected interfaces and help static analysis.",
      "They are not automatically enforced at runtime; validate untrusted input separately."
    ]
  },
  {
    "id": 17,
    "question": "Dataclasses",
    "answer": [
      "dataclasses generate common methods such as __init__ and __repr__ from declared fields.",
      "Use default_factory for mutable defaults and frozen=True when immutable instances are appropriate."
    ]
  },
  {
    "id": 18,
    "question": "Magic Methods",
    "answer": [
      "Dunder methods integrate objects with Python syntax and protocols.",
      "Implement the relevant protocol methods instead of relying on type-specific checks."
    ]
  },
  {
    "id": 19,
    "question": "MRO",
    "answer": [
      "Method Resolution Order defines where Python looks for attributes in an inheritance graph.",
      "super() follows the MRO and supports cooperative multiple inheritance."
    ]
  },
  {
    "id": 20,
    "question": "Memory Management",
    "answer": [
      "CPython primarily uses reference counting plus a cyclic garbage collector.",
      "Unclosed resources need explicit cleanup even if their Python objects are later collected."
    ]
  },
  {
    "id": 21,
    "question": "Dictionary Internals",
    "answer": [
      "dict is a hash table with average constant-time lookup under typical conditions.",
      "Keys must be hashable and their hash/equality behavior must remain stable while stored."
    ]
  },
  {
    "id": 22,
    "question": "Equality and Hashing",
    "answer": [
      "Objects that compare equal must have equal hashes to work correctly as dict keys or set members.",
      "Mutable value-based objects should not usually be hashable."
    ]
  },
  {
    "id": 23,
    "question": "Virtual Environments",
    "answer": [
      "A virtual environment isolates project dependencies from other Python installations.",
      "Pin and reproduce dependencies using the project's chosen packaging workflow."
    ]
  },
  {
    "id": 24,
    "question": "Packages and Imports",
    "answer": [
      "Packages organize modules and imports follow Python's module search path.",
      "Avoid import-time side effects and use explicit package boundaries for maintainability."
    ]
  },
  {
    "id": 25,
    "question": "Testing and Mocking",
    "answer": [
      "Unit tests cover focused behavior; integration tests verify collaborating components.",
      "Mock external boundaries selectively and assert observable behavior rather than implementation details."
    ]
  },
  {
    "id": 26,
    "question": "Profiling",
    "answer": [
      "Profile representative workloads to find CPU or memory bottlenecks.",
      "Optimize measured hot paths and rerun the same workload to verify improvement."
    ]
  },
  {
    "id": 27,
    "question": "lru_cache",
    "answer": [
      "lru_cache memoizes function results using call arguments as cache keys.",
      "Use it for stable, repeatable computations and bound cache size when inputs can grow."
    ]
  },
  {
    "id": 28,
    "question": "WSGI and ASGI",
    "answer": [
      "WSGI is a synchronous server interface; ASGI supports asynchronous applications and long-lived protocols.",
      "Select a compatible server/framework and avoid blocking async request handlers."
    ]
  },
  {
    "id": 29,
    "question": "Database Transactions",
    "answer": [
      "Transactions group related database changes and provide commit/rollback behavior.",
      "Use context managers and keep transactions short to avoid holding locks unnecessarily."
    ]
  },
  {
    "id": 30,
    "question": "Application Configuration",
    "answer": [
      "Keep configuration separate from code and validate required settings at startup.",
      "Do not store secrets in source control or expose server-only values to clients."
    ]
  }
];

export default questions;
