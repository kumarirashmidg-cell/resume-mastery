const questions = [
  {
    "id": 1,
    "question": "Closure",
    "answer": [
      "A closure retains access to its lexical scope after the outer function returns.",
      "Useful for callbacks and private state; avoid unintentionally retaining large object graphs."
    ]
  },
  {
    "id": 2,
    "question": "Lexical Scope",
    "answer": [
      "Scope is determined by where functions and blocks are written.",
      "Identifier lookup walks outward through the lexical environment chain."
    ]
  },
  {
    "id": 3,
    "question": "Hoisting",
    "answer": [
      "Declarations are processed before their scope executes.",
      "Function declarations are initialized; var is initialized to undefined, while let/const stay uninitialized until declaration."
    ]
  },
  {
    "id": 4,
    "question": "Temporal Dead Zone",
    "answer": [
      "The TDZ is the period from entering a block until a let/const declaration executes.",
      "Accessing the binding during this period throws ReferenceError."
    ]
  },
  {
    "id": 5,
    "question": "var, let, const",
    "answer": [
      "var is function-scoped; let and const are block-scoped.",
      "const prevents rebinding, not mutation of an object it references."
    ]
  },
  {
    "id": 6,
    "question": "this Binding",
    "answer": [
      "In a regular function, this depends on how the function is called.",
      "Arrow functions capture this lexically; methods can lose their receiver when detached."
    ]
  },
  {
    "id": 7,
    "question": "call, apply, bind",
    "answer": [
      "call invokes with arguments individually; apply accepts an argument array.",
      "bind returns a new function with this and optional leading arguments fixed."
    ]
  },
  {
    "id": 8,
    "question": "Prototype Chain",
    "answer": [
      "Objects can delegate property lookup to another object through their prototype.",
      "Lookup continues up the chain until a property is found or the chain ends."
    ]
  },
  {
    "id": 9,
    "question": "Event Loop",
    "answer": [
      "JavaScript runs synchronous work on the call stack; host APIs handle asynchronous operations.",
      "The event loop schedules queued callbacks when the stack is clear."
    ]
  },
  {
    "id": 10,
    "question": "Microtasks",
    "answer": [
      "Promise reactions and queueMicrotask callbacks run in the microtask queue.",
      "The queue is drained before the event loop proceeds to the next task."
    ]
  },
  {
    "id": 11,
    "question": "Promises",
    "answer": [
      "A promise represents an eventual fulfillment value or rejection reason.",
      "Return values and thrown errors in then/catch handlers determine the next promise state."
    ]
  },
  {
    "id": 12,
    "question": "async/await",
    "answer": [
      "async functions always return a promise; await pauses that function until a promise settles.",
      "Use try/catch for awaited failures and avoid serial awaits for independent work."
    ]
  },
  {
    "id": 13,
    "question": "Promise Combinators",
    "answer": [
      "all rejects on the first rejection; allSettled waits for every outcome.",
      "race settles with the first settled input; any fulfills with the first fulfillment."
    ]
  },
  {
    "id": 14,
    "question": "Equality",
    "answer": [
      "=== compares without type coercion; == applies coercion rules before comparison.",
      "Prefer strict equality unless coercion is deliberately part of the logic."
    ]
  },
  {
    "id": 15,
    "question": "Type Coercion",
    "answer": [
      "Operators can convert values implicitly, such as strings during + and numbers during subtraction.",
      "Use explicit conversions at boundaries to make intent predictable."
    ]
  },
  {
    "id": 16,
    "question": "null and undefined",
    "answer": [
      "undefined usually represents a missing or uninitialized value; null is an intentional empty value.",
      "Use explicit checks when zero, false, or an empty string are valid values."
    ]
  },
  {
    "id": 17,
    "question": "NaN",
    "answer": [
      "NaN represents an invalid numeric result and is unequal to every value, including itself.",
      "Use Number.isNaN(value) to test it without coercing other types."
    ]
  },
  {
    "id": 18,
    "question": "Map and Object",
    "answer": [
      "Map accepts keys of any type and preserves insertion order.",
      "Objects are commonly used for records with string or symbol keys and prototype behavior."
    ]
  },
  {
    "id": 19,
    "question": "Set",
    "answer": [
      "Set stores unique values and preserves insertion order.",
      "It is useful for deduplication and membership checks."
    ]
  },
  {
    "id": 20,
    "question": "WeakMap",
    "answer": [
      "WeakMap keys are objects held weakly, so the map does not keep otherwise unreachable keys alive.",
      "It is useful for metadata associated with object lifetimes; it is not enumerable."
    ]
  },
  {
    "id": 21,
    "question": "Shallow and Deep Copy",
    "answer": [
      "A shallow copy duplicates only the outer container; nested references remain shared.",
      "A deep copy duplicates nested data too, but must handle supported types and cycles correctly."
    ]
  },
  {
    "id": 22,
    "question": "Spread and Rest",
    "answer": [
      "Spread expands iterable or object properties into a new expression.",
      "Rest gathers remaining arguments or properties into an array or object."
    ]
  },
  {
    "id": 23,
    "question": "Destructuring",
    "answer": [
      "Destructuring extracts values from arrays or properties from objects into bindings.",
      "Defaults apply to undefined values; nested patterns should be kept readable."
    ]
  },
  {
    "id": 24,
    "question": "Array Methods",
    "answer": [
      "map transforms each item; filter selects items; reduce accumulates a result.",
      "Prefer immutable transformations when the original array is shared with other code."
    ]
  },
  {
    "id": 25,
    "question": "Debounce",
    "answer": [
      "Debounce delays work until calls have stopped for a configured interval.",
      "Useful for search input; cancel pending work when the component or task is disposed."
    ]
  },
  {
    "id": 26,
    "question": "Throttle",
    "answer": [
      "Throttle limits how often a function can run during repeated calls.",
      "Useful for scroll or resize handlers where periodic updates are sufficient."
    ]
  },
  {
    "id": 27,
    "question": "Event Delegation",
    "answer": [
      "Attach one listener to a common ancestor and use event.target or closest() to identify the source.",
      "It reduces listeners and works well for dynamically added descendants."
    ]
  },
  {
    "id": 28,
    "question": "Event Propagation",
    "answer": [
      "Events generally travel through capture, target, and bubble phases.",
      "stopPropagation stops further propagation; preventDefault cancels a default action when allowed."
    ]
  },
  {
    "id": 29,
    "question": "ES Modules",
    "answer": [
      "import/export define statically analyzable module dependencies and bindings.",
      "Modules are evaluated once per module graph and their exports are live bindings."
    ]
  },
  {
    "id": 30,
    "question": "Memory Leaks",
    "answer": [
      "Leaks occur when unused objects remain reachable, often through listeners, timers, or caches.",
      "Remove subscriptions and timers during cleanup and profile heap growth over repeated actions."
    ]
  }
];

export default questions;
