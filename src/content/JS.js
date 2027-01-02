const questions = [
  {
    id: 1,
    question: "Ajax",
    answer: [
      {
        type: "text",
        content:
          "AJAX stands for Asynchronous JavaScript and XML.\nBy using AJAX, the client can send and receive data from a web server asynchronously without reloading the entire page, which improves performance and user experience.",
      },
      {
        type: "text",
        content:
          "For example, if we want to update a specific part of the UI, we can do it without refreshing the whole webpage.",
      },
      {
        type: "text",
        content:
          "Traditionally, AJAX requests were created using the XMLHttpRequest (XHR) API.\nNowadays, the Fetch API is a modern alternative way to make network requests, which provides better syntax.",
      },
      {
        type: "code",
        content:
          '// XMLHttpRequest (XHR)\nconst xhr = new XMLHttpRequest();\nxhr.open("GET", "https://api.example.com/data");\nxhr.onload = function () {\n  console.log(xhr.responseText);\n};\nxhr.send();',
      },
      {
        type: "code",
        content:
          '// Fetch API\nasync function getUsers() {\n  try {\n    const res = await fetch(\n      "https://jsonplaceholder.typicode.com/users"\n    );\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.log(err);\n  }\n}\ngetUsers();',
      },
    ],
  },
  {
    id: 2,
    question: "Async/Await",
    answer: [
      {
        type: "text",
        content:
          "async/await is a modern way to handle asynchronous operations in JavaScript. It is built on top of Promises and makes asynchronous code look like synchronous code, which is easier to read and maintain.",
      },
      {
        type: "text",
        content:
          "The async keyword is used to declare an asynchronous function, and this function implicitly returns a Promise.\nThe await keyword is used inside an async function to pause execution until the Promise settles and returns its resolved value.",
      },
      {
        type: "text",
        content:
          "NOTE:\n👉 An async function is different from a normal function because it always returns a Promise.\n👉 You can use try/catch for error handling in async/await.\n👉 Traditionally, await is used inside an async function.",
      },
      {
        type: "code",
        content:
          'const p = new Promise((resolve, reject) => {\n  resolve("Promise Resolved Value !!");\n});\n\nasync function handlePromise() {\n  const val = await p;\n  console.log(val);\n}\n\nhandlePromise();',
      },
      {
        type: "code",
        content:
          "const myPromise = new Promise((resolve) => {\n  setTimeout(() => {\n    resolve(5);\n  }, 1000);\n});\n\nasync function handlePromise() {\n  const result = await myPromise;\n  console.log(result);\n}\n\nhandlePromise();",
      },
      {
        type: "code",
        content:
          '// Handle error by try/catch\nasync function fetchData() {\n  try {\n    const res = await fetch(\n      "https://jsonplaceholder.typicode.com/posts"\n    );\n    const data = await res.json();\n    console.log(data);\n  } catch (error) {\n    console.log("Error:", error.message);\n    throw error;\n  }\n}\n\nfetchData();',
      },
      {
        type: "code",
        content:
          'function fetchData() {\n  return new Promise((resolve) => {\n    setTimeout(() => {\n      resolve("Data received");\n    }, 2000);\n  });\n}\n\nasync function getUser() {\n  const result = await fetchData();\n  console.log(result);\n}\n\ngetUser();',
      },
      {
        type: "text",
        content:
          ".then() is a method used to handle a Promise when it is fulfilled. It takes a callback function that runs when the Promise is fulfilled and receives the resolved value as an argument.\nIt can also return a new Promise, which allows us to chain multiple .then() methods together.\nWe can use the .catch() method for error handling.",
      },
      {
        type: "code",
        content:
          'const p = new Promise((resolve, reject) => {\n  resolve("Promise Resolved Value !!");\n});\n\nfunction getData() {\n  return p;\n}\n\nconst dataPromise = getData();\ndataPromise.then(res => console.log(res));',
      },
      {
        type: "code",
        content:
          'fetch("/api/users")\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.log(error));',
      },
    ],
  },
  {
    id: 3,
    question: "Hoisting",
    answer: [
      {
        type: "text",
        content: "Declarations are processed before their scope executes.",
      },
      {
        type: "text",
        content:
          "Function declarations are initialized; var is initialized to undefined, while let/const stay uninitialized until declaration.",
      },
    ],
  },
  {
    id: 4,
    question: "Temporal Dead Zone",
    answer: [
      {
        type: "text",
        content:
          "The TDZ is the period from entering a block until a let/const declaration executes.",
      },
      {
        type: "text",
        content:
          "Accessing the binding during this period throws ReferenceError.",
      },
    ],
  },
  {
    id: 5,
    question: "var, let, const",
    answer: [
      {
        type: "text",
        content: "var is function-scoped; let and const are block-scoped.",
      },
      {
        type: "text",
        content:
          "const prevents rebinding, not mutation of an object it references.",
      },
    ],
  },
  {
    id: 6,
    question: "this Binding",
    answer: [
      {
        type: "text",
        content:
          "In a regular function, this depends on how the function is called.",
      },
      {
        type: "text",
        content:
          "Arrow functions capture this lexically; methods can lose their receiver when detached.",
      },
    ],
  },
  {
    id: 7,
    question: "call, apply, bind",
    answer: [
      {
        type: "text",
        content:
          "call invokes with arguments individually; apply accepts an argument array.",
      },
      {
        type: "text",
        content:
          "bind returns a new function with this and optional leading arguments fixed.",
      },
    ],
  },
  {
    id: 8,
    question: "Prototype Chain",
    answer: [
      {
        type: "text",
        content:
          "Objects can delegate property lookup to another object through their prototype.",
      },
      {
        type: "text",
        content:
          "Lookup continues up the chain until a property is found or the chain ends.",
      },
    ],
  },
  {
    id: 9,
    question: "Event Loop",
    answer: [
      {
        type: "text",
        content:
          "JavaScript runs synchronous work on the call stack; host APIs handle asynchronous operations.",
      },
      {
        type: "text",
        content:
          "The event loop schedules queued callbacks when the stack is clear.",
      },
    ],
  },
  {
    id: 10,
    question: "Microtasks",
    answer: [
      {
        type: "text",
        content:
          "Promise reactions and queueMicrotask callbacks run in the microtask queue.",
      },
      {
        type: "text",
        content:
          "The queue is drained before the event loop proceeds to the next task.",
      },
    ],
  },
  {
    id: 11,
    question: "Promises",
    answer: [
      {
        type: "text",
        content:
          "A promise represents an eventual fulfillment value or rejection reason.",
      },
      {
        type: "text",
        content:
          "Return values and thrown errors in then/catch handlers determine the next promise state.",
      },
    ],
  },
  {
    id: 12,
    question: "async/await",
    answer: [
      {
        type: "text",
        content:
          "async functions always return a promise; await pauses that function until a promise settles.",
      },
      {
        type: "text",
        content:
          "Use try/catch for awaited failures and avoid serial awaits for independent work.",
      },
    ],
  },
  {
    id: 13,
    question: "Promise Combinators",
    answer: [
      {
        type: "text",
        content:
          "all rejects on the first rejection; allSettled waits for every outcome.",
      },
      {
        type: "text",
        content:
          "race settles with the first settled input; any fulfills with the first fulfillment.",
      },
    ],
  },
  {
    id: 14,
    question: "Equality",
    answer: [
      {
        type: "text",
        content:
          "=== compares without type coercion; == applies coercion rules before comparison.",
      },
      {
        type: "text",
        content:
          "Prefer strict equality unless coercion is deliberately part of the logic.",
      },
    ],
  },
  {
    id: 15,
    question: "Type Coercion",
    answer: [
      {
        type: "text",
        content:
          "Operators can convert values implicitly, such as strings during + and numbers during subtraction.",
      },
      {
        type: "text",
        content:
          "Use explicit conversions at boundaries to make intent predictable.",
      },
    ],
  },
  {
    id: 16,
    question: "null and undefined",
    answer: [
      {
        type: "text",
        content:
          "undefined usually represents a missing or uninitialized value; null is an intentional empty value.",
      },
      {
        type: "text",
        content:
          "Use explicit checks when zero, false, or an empty string are valid values.",
      },
    ],
  },
  {
    id: 17,
    question: "NaN",
    answer: [
      {
        type: "text",
        content:
          "NaN represents an invalid numeric result and is unequal to every value, including itself.",
      },
      {
        type: "text",
        content:
          "Use Number.isNaN(value) to test it without coercing other types.",
      },
    ],
  },
  {
    id: 18,
    question: "Map and Object",
    answer: [
      {
        type: "text",
        content: "Map accepts keys of any type and preserves insertion order.",
      },
      {
        type: "text",
        content:
          "Objects are commonly used for records with string or symbol keys and prototype behavior.",
      },
    ],
  },
  {
    id: 19,
    question: "Set",
    answer: [
      {
        type: "text",
        content: "Set stores unique values and preserves insertion order.",
      },
      {
        type: "text",
        content: "It is useful for deduplication and membership checks.",
      },
    ],
  },
  {
    id: 20,
    question: "WeakMap",
    answer: [
      {
        type: "text",
        content:
          "WeakMap keys are objects held weakly, so the map does not keep otherwise unreachable keys alive.",
      },
      {
        type: "text",
        content:
          "It is useful for metadata associated with object lifetimes; it is not enumerable.",
      },
    ],
  },
  {
    id: 21,
    question: "Shallow and Deep Copy",
    answer: [
      {
        type: "text",
        content:
          "A shallow copy duplicates only the outer container; nested references remain shared.",
      },
      {
        type: "text",
        content:
          "A deep copy duplicates nested data too, but must handle supported types and cycles correctly.",
      },
    ],
  },
  {
    id: 22,
    question: "Spread and Rest",
    answer: [
      {
        type: "text",
        content:
          "Spread expands iterable or object properties into a new expression.",
      },
      {
        type: "text",
        content:
          "Rest gathers remaining arguments or properties into an array or object.",
      },
    ],
  },
  {
    id: 23,
    question: "Destructuring",
    answer: [
      {
        type: "text",
        content:
          "Destructuring extracts values from arrays or properties from objects into bindings.",
      },
      {
        type: "text",
        content:
          "Defaults apply to undefined values; nested patterns should be kept readable.",
      },
    ],
  },
  {
    id: 24,
    question: "Array Methods",
    answer: [
      {
        type: "text",
        content:
          "map transforms each item; filter selects items; reduce accumulates a result.",
      },
      {
        type: "text",
        content:
          "Prefer immutable transformations when the original array is shared with other code.",
      },
    ],
  },
  {
    id: 25,
    question: "Debounce",
    answer: [
      {
        type: "text",
        content:
          "Debounce delays work until calls have stopped for a configured interval.",
      },
      {
        type: "text",
        content:
          "Useful for search input; cancel pending work when the component or task is disposed.",
      },
    ],
  },
  {
    id: 26,
    question: "Throttle",
    answer: [
      {
        type: "text",
        content:
          "Throttle limits how often a function can run during repeated calls.",
      },
      {
        type: "text",
        content:
          "Useful for scroll or resize handlers where periodic updates are sufficient.",
      },
    ],
  },
  {
    id: 27,
    question: "Event Delegation",
    answer: [
      {
        type: "text",
        content:
          "Attach one listener to a common ancestor and use event.target or closest() to identify the source.",
      },
      {
        type: "text",
        content:
          "It reduces listeners and works well for dynamically added descendants.",
      },
    ],
  },
  {
    id: 28,
    question: "Event Propagation",
    answer: [
      {
        type: "text",
        content:
          "Events generally travel through capture, target, and bubble phases.",
      },
      {
        type: "text",
        content:
          "stopPropagation stops further propagation; preventDefault cancels a default action when allowed.",
      },
    ],
  },
  {
    id: 29,
    question: "ES Modules",
    answer: [
      {
        type: "text",
        content:
          "import/export define statically analyzable module dependencies and bindings.",
      },
      {
        type: "text",
        content:
          "Modules are evaluated once per module graph and their exports are live bindings.",
      },
    ],
  },
  {
    id: 30,
    question: "Memory Leaks",
    answer: [
      {
        type: "text",
        content:
          "Leaks occur when unused objects remain reachable, often through listeners, timers, or caches.",
      },
      {
        type: "text",
        content:
          "Remove subscriptions and timers during cleanup and profile heap growth over repeated actions.",
      },
    ],
  },
];

export default questions;
