const questions = {
  KT: [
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
  CM: [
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
  US: [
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
  HY: [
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
  ECHO: [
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
  Bone: [
    {
      id: 1,
      question: "What is a closure?",
      answer: [
        "A closure is a function bundled with references to variables from its surrounding lexical scope.",
        "It lets an inner function access those variables even after the outer function has returned.",
        "Example:\nfunction makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2",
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
    {
      id: 4,
      question: "What is the difference between == and ===?",
      answer: [
        "== compares values after performing type conversion when needed.",
        "=== compares both value and type without implicit type conversion.",
        'Example:\nconsole.log(5 == "5");  // true\nconsole.log(5 === "5"); // false',
      ],
    },
    {
      id: 5,
      question: "What is the difference between null and undefined?",
      answer: [
        "undefined means a variable has been declared but has not been assigned a value.",
        "null represents an intentional absence of a value.",
        "Example:\nlet a;\nlet b = null;\nconsole.log(a); // undefined\nconsole.log(b); // null",
      ],
    },
    {
      id: 6,
      question: "What is hoisting in JavaScript?",
      answer: [
        "Hoisting is JavaScript's behavior of processing declarations before executing the code in their scope.",
        "var declarations are initialized with undefined, while let and const remain in the temporal dead zone.",
        "Function declarations can be called before their definition.",
        "Example:\nconsole.log(a); // undefined\nvar a = 10;",
      ],
    },
    {
      id: 7,
      question:
        "What is the difference between function declaration and function expression?",
      answer: [
        "A function declaration defines a named function and is hoisted with its implementation.",
        "A function expression assigns a function to a variable and cannot be used before the variable is initialized.",
        'Example:\nfunction greet() {\n  return "Hello";\n}\n\nconst sayHi = function() {\n  return "Hi";\n};',
      ],
    },
    {
      id: 8,
      question:
        "What is the difference between arrow functions and regular functions?",
      answer: [
        "Arrow functions do not have their own this; they inherit it from the surrounding scope.",
        "Regular functions have their own this depending on how they are called.",
        "Arrow functions cannot be used as constructors with the new keyword.",
        "Arrow functions also do not have their own arguments object.",
      ],
    },
    {
      id: 9,
      question: "What is the this keyword in JavaScript?",
      answer: [
        "this refers to the object associated with the current function call.",
        "In a regular object method, this usually refers to the object calling the method.",
        "In an arrow function, this is inherited from its surrounding lexical scope.",
        'Example:\nconst user = {\n  name: "Divya",\n  greet() {\n    console.log(this.name);\n  }\n};\nuser.greet(); // Divya',
      ],
    },
    {
      id: 10,
      question: "What is the difference between call, apply, and bind?",
      answer: [
        "All three methods allow us to control the value of this inside a function.",
        "call() invokes a function immediately and accepts arguments individually.",
        "apply() invokes a function immediately and accepts arguments as an array.",
        "bind() returns a new function with a fixed this value.",
        'Example:\nfunction greet(city) {\n  console.log(this.name, city);\n}\n\nconst user = { name: "Divya" };\ngreet.call(user, "Patna");\ngreet.apply(user, ["Patna"]);\nconst fn = greet.bind(user, "Patna");\nfn();',
      ],
    },
    {
      id: 11,
      question: "What is the difference between map(), filter(), and reduce()?",
      answer: [
        "map() transforms each element and returns a new array of the same length.",
        "filter() returns a new array containing elements that satisfy a condition.",
        "reduce() processes array elements and combines them into a single result.",
        "Example:\nconst nums = [1, 2, 3, 4];\nnums.map(n => n * 2);      // [2, 4, 6, 8]\nnums.filter(n => n > 2);  // [3, 4]\nnums.reduce((a, b) => a + b, 0); // 10",
      ],
    },
    {
      id: 12,
      question: "What is the difference between forEach() and map()?",
      answer: [
        "forEach() executes a callback for every array element but does not return a new array.",
        "map() executes a callback and returns a new array containing the transformed values.",
        "Use forEach() for side effects and map() when you need transformed data.",
      ],
    },
    {
      id: 13,
      question: "What is the difference between slice() and splice()?",
      answer: [
        "slice() returns a portion of an array without modifying the original array.",
        "splice() adds, removes, or replaces elements and modifies the original array.",
        "Example:\nconst arr = [1, 2, 3, 4];\narr.slice(1, 3);  // [2, 3]\narr.splice(1, 2); // removes [2, 3]",
      ],
    },
    {
      id: 14,
      question: "What is the difference between shallow copy and deep copy?",
      answer: [
        "A shallow copy creates a new outer object but keeps references to nested objects.",
        "A deep copy creates independent copies of nested objects as well.",
        'Example:\nconst original = { user: { name: "Divya" } };\nconst shallow = { ...original };\nshallow.user.name = "Rahul";\nconsole.log(original.user.name); // Rahul',
      ],
    },
    {
      id: 15,
      question: "What is the difference between spread and rest operators?",
      answer: [
        "Both use the ... syntax, but their purpose is different.",
        "Spread expands an iterable or object into individual elements or properties.",
        "Rest collects multiple values into a single array or object.",
        "Example:\nconst arr = [1, 2];\nconst copy = [...arr];\n\nfunction sum(...numbers) {\n  return numbers.reduce((a, b) => a + b, 0);\n}",
      ],
    },
    {
      id: 16,
      question: "What is destructuring in JavaScript?",
      answer: [
        "Destructuring allows us to extract values from arrays or properties from objects into separate variables.",
        "It makes code shorter and easier to read.",
        'Example:\nconst user = { name: "Divya", age: 25 };\nconst { name, age } = user;\n\nconst numbers = [10, 20];\nconst [first, second] = numbers;',
      ],
    },
    {
      id: 17,
      question: "What are Promises in JavaScript?",
      answer: [
        "A Promise represents the eventual result of an asynchronous operation.",
        "It has three states: pending, fulfilled, and rejected.",
        "We handle successful results using then() and errors using catch().",
        "Example:\nfetch('/api/users')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.log(err));",
      ],
    },
    {
      id: 18,
      question:
        "What is the difference between Promise.all(), Promise.allSettled(), and Promise.race()?",
      answer: [
        "Promise.all() resolves when all promises fulfill and rejects as soon as one rejects.",
        "Promise.allSettled() waits for every promise to settle, whether fulfilled or rejected.",
        "Promise.race() settles with the result of the first promise that settles.",
        "Promise.any() fulfills with the first fulfilled promise and rejects if all promises reject.",
      ],
    },
    {
      id: 19,
      question: "What is async/await in JavaScript?",
      answer: [
        "async/await is a cleaner way to write asynchronous code using Promises.",
        "An async function always returns a Promise.",
        "await pauses execution inside the async function until the Promise settles, without blocking the JavaScript thread.",
        "We commonly use try/catch to handle errors.",
        "Example:\nasync function getUsers() {\n  try {\n    const response = await fetch('/api/users');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.log(error);\n  }\n}",
      ],
    },
    {
      id: 20,
      question:
        "What is the difference between synchronous and asynchronous JavaScript?",
      answer: [
        "Synchronous code executes one operation at a time and waits for each operation to finish.",
        "Asynchronous code allows operations like API calls and timers to complete without blocking the main JavaScript execution.",
        "Example: fetch() is asynchronous, while a normal variable assignment is synchronous.",
      ],
    },
    {
      id: 21,
      question: "What is debouncing in JavaScript?",
      answer: [
        "Debouncing delays function execution until a specified time has passed without another call.",
        "If the function is called again before the delay ends, the previous timer is reset.",
        "It is commonly used in search inputs to avoid making API calls on every keystroke.",
        "Example:\nfunction debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}",
      ],
    },
    {
      id: 22,
      question: "What is throttling in JavaScript?",
      answer: [
        "Throttling limits how frequently a function can execute within a specific time interval.",
        "Even if the event occurs many times, the function executes at most once per interval.",
        "It is useful for scroll, resize, and mouse movement events.",
        "Example:\nfunction throttle(fn, delay) {\n  let lastCall = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastCall >= delay) {\n      lastCall = now;\n      fn(...args);\n    }\n  };\n}",
      ],
    },
    {
      id: 23,
      question: "What is event delegation in JavaScript?",
      answer: [
        "Event delegation means attaching one event listener to a parent element instead of adding listeners to every child.",
        "It works because events like click bubble from child elements to their ancestors.",
        "We can use event.target to identify which child triggered the event.",
        "It is useful for dynamically created elements and reducing event listeners.",
      ],
    },
    {
      id: 24,
      question: "What is event bubbling and event capturing?",
      answer: [
        "Event capturing is when an event travels from the document down to the target element.",
        "Event bubbling is when an event travels from the target element back up through its ancestors.",
        "By default, most event listeners use the bubbling phase.",
        "We can enable capturing using addEventListener('click', handler, true).",
      ],
    },
    {
      id: 25,
      question:
        "What is the difference between localStorage, sessionStorage, and cookies?",
      answer: [
        "localStorage stores data without an automatic expiration and keeps it across browser sessions.",
        "sessionStorage stores data for the current browser tab session.",
        "Cookies can have expiration dates and are automatically sent with matching HTTP requests.",
        "localStorage and sessionStorage store string values, so objects need JSON.stringify() and JSON.parse().",
      ],
    },
    {
      id: 26,
      question: "What are prototypes and prototypal inheritance?",
      answer: [
        "Every JavaScript object has an internal prototype link to another object or null.",
        "When we access a property that does not exist on an object, JavaScript searches its prototype chain.",
        "This allows objects to share properties and methods through inheritance.",
        'Example:\nconst user = {\n  greet() {\n    return "Hello";\n  }\n};\n\nconst admin = Object.create(user);\nconsole.log(admin.greet()); // Hello',
      ],
    },
    {
      id: 27,
      question:
        "What is the difference between primitive and reference data types?",
      answer: [
        "Primitive types include string, number, boolean, undefined, null, bigint, and symbol.",
        "Primitive values are copied by value.",
        "Objects, arrays, and functions are reference types. Assigning them copies the reference, not the object itself.",
        'Example:\nconst a = { name: "Divya" };\nconst b = a;\nb.name = "Rahul";\nconsole.log(a.name); // Rahul',
      ],
    },
    {
      id: 28,
      question: "What is the difference between Set and Map?",
      answer: [
        "Set stores unique values and automatically removes duplicates.",
        "Map stores key-value pairs, where keys can be of any data type.",
        "Set is useful for removing duplicate values, while Map is useful for storing and accessing data using keys.",
        'Example:\nconst unique = new Set([1, 2, 2, 3]);\nconst userMap = new Map();\nuserMap.set("name", "Divya");',
      ],
    },
    {
      id: 29,
      question: "What is optional chaining and nullish coalescing?",
      answer: [
        "Optional chaining (?.) safely accesses nested properties without throwing an error when an intermediate value is null or undefined.",
        "Nullish coalescing (??) provides a default value only when the left side is null or undefined.",
        "Example:\nconst user = { profile: null };\nconsole.log(user.profile?.name); // undefined\nconsole.log(user.age ?? 25); // 25",
      ],
    },
    {
      id: 30,
      question:
        "What is the difference between JSON.stringify() and JSON.parse()?",
      answer: [
        "JSON.stringify() converts a JavaScript value into a JSON string.",
        "JSON.parse() converts a valid JSON string back into a JavaScript value.",
        "They are commonly used when storing objects in localStorage or exchanging data with APIs.",
        'Example:\nconst user = { name: "Divya" };\nconst str = JSON.stringify(user);\nconst obj = JSON.parse(str);',
      ],
    },
  ],
  JS: [
    {
      id: 1,
      question: "What is a closure?",
      answer: [
        "A closure is a function bundled with references to variables from its surrounding lexical scope.",
        "It lets an inner function access those variables even after the outer function has returned.",
        "Example:\nfunction makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2",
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
    {
      id: 4,
      question: "What is the difference between == and ===?",
      answer: [
        "== compares values after performing type conversion when needed.",
        "=== compares both value and type without implicit type conversion.",
        'Example:\nconsole.log(5 == "5");  // true\nconsole.log(5 === "5"); // false',
      ],
    },
    {
      id: 5,
      question: "What is the difference between null and undefined?",
      answer: [
        "undefined means a variable has been declared but has not been assigned a value.",
        "null represents an intentional absence of a value.",
        "Example:\nlet a;\nlet b = null;\nconsole.log(a); // undefined\nconsole.log(b); // null",
      ],
    },
    {
      id: 6,
      question: "What is hoisting in JavaScript?",
      answer: [
        "Hoisting is JavaScript's behavior of processing declarations before executing the code in their scope.",
        "var declarations are initialized with undefined, while let and const remain in the temporal dead zone.",
        "Function declarations can be called before their definition.",
        "Example:\nconsole.log(a); // undefined\nvar a = 10;",
      ],
    },
    {
      id: 7,
      question:
        "What is the difference between function declaration and function expression?",
      answer: [
        "A function declaration defines a named function and is hoisted with its implementation.",
        "A function expression assigns a function to a variable and cannot be used before the variable is initialized.",
        'Example:\nfunction greet() {\n  return "Hello";\n}\n\nconst sayHi = function() {\n  return "Hi";\n};',
      ],
    },
    {
      id: 8,
      question:
        "What is the difference between arrow functions and regular functions?",
      answer: [
        "Arrow functions do not have their own this; they inherit it from the surrounding scope.",
        "Regular functions have their own this depending on how they are called.",
        "Arrow functions cannot be used as constructors with the new keyword.",
        "Arrow functions also do not have their own arguments object.",
      ],
    },
    {
      id: 9,
      question: "What is the this keyword in JavaScript?",
      answer: [
        "this refers to the object associated with the current function call.",
        "In a regular object method, this usually refers to the object calling the method.",
        "In an arrow function, this is inherited from its surrounding lexical scope.",
        'Example:\nconst user = {\n  name: "Divya",\n  greet() {\n    console.log(this.name);\n  }\n};\nuser.greet(); // Divya',
      ],
    },
    {
      id: 10,
      question: "What is the difference between call, apply, and bind?",
      answer: [
        "All three methods allow us to control the value of this inside a function.",
        "call() invokes a function immediately and accepts arguments individually.",
        "apply() invokes a function immediately and accepts arguments as an array.",
        "bind() returns a new function with a fixed this value.",
        'Example:\nfunction greet(city) {\n  console.log(this.name, city);\n}\n\nconst user = { name: "Divya" };\ngreet.call(user, "Patna");\ngreet.apply(user, ["Patna"]);\nconst fn = greet.bind(user, "Patna");\nfn();',
      ],
    },
    {
      id: 11,
      question: "What is the difference between map(), filter(), and reduce()?",
      answer: [
        "map() transforms each element and returns a new array of the same length.",
        "filter() returns a new array containing elements that satisfy a condition.",
        "reduce() processes array elements and combines them into a single result.",
        "Example:\nconst nums = [1, 2, 3, 4];\nnums.map(n => n * 2);      // [2, 4, 6, 8]\nnums.filter(n => n > 2);  // [3, 4]\nnums.reduce((a, b) => a + b, 0); // 10",
      ],
    },
    {
      id: 12,
      question: "What is the difference between forEach() and map()?",
      answer: [
        "forEach() executes a callback for every array element but does not return a new array.",
        "map() executes a callback and returns a new array containing the transformed values.",
        "Use forEach() for side effects and map() when you need transformed data.",
      ],
    },
    {
      id: 13,
      question: "What is the difference between slice() and splice()?",
      answer: [
        "slice() returns a portion of an array without modifying the original array.",
        "splice() adds, removes, or replaces elements and modifies the original array.",
        "Example:\nconst arr = [1, 2, 3, 4];\narr.slice(1, 3);  // [2, 3]\narr.splice(1, 2); // removes [2, 3]",
      ],
    },
    {
      id: 14,
      question: "What is the difference between shallow copy and deep copy?",
      answer: [
        "A shallow copy creates a new outer object but keeps references to nested objects.",
        "A deep copy creates independent copies of nested objects as well.",
        'Example:\nconst original = { user: { name: "Divya" } };\nconst shallow = { ...original };\nshallow.user.name = "Rahul";\nconsole.log(original.user.name); // Rahul',
      ],
    },
    {
      id: 15,
      question: "What is the difference between spread and rest operators?",
      answer: [
        "Both use the ... syntax, but their purpose is different.",
        "Spread expands an iterable or object into individual elements or properties.",
        "Rest collects multiple values into a single array or object.",
        "Example:\nconst arr = [1, 2];\nconst copy = [...arr];\n\nfunction sum(...numbers) {\n  return numbers.reduce((a, b) => a + b, 0);\n}",
      ],
    },
    {
      id: 16,
      question: "What is destructuring in JavaScript?",
      answer: [
        "Destructuring allows us to extract values from arrays or properties from objects into separate variables.",
        "It makes code shorter and easier to read.",
        'Example:\nconst user = { name: "Divya", age: 25 };\nconst { name, age } = user;\n\nconst numbers = [10, 20];\nconst [first, second] = numbers;',
      ],
    },
    {
      id: 17,
      question: "What are Promises in JavaScript?",
      answer: [
        "A Promise represents the eventual result of an asynchronous operation.",
        "It has three states: pending, fulfilled, and rejected.",
        "We handle successful results using then() and errors using catch().",
        "Example:\nfetch('/api/users')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.log(err));",
      ],
    },
    {
      id: 18,
      question:
        "What is the difference between Promise.all(), Promise.allSettled(), and Promise.race()?",
      answer: [
        "Promise.all() resolves when all promises fulfill and rejects as soon as one rejects.",
        "Promise.allSettled() waits for every promise to settle, whether fulfilled or rejected.",
        "Promise.race() settles with the result of the first promise that settles.",
        "Promise.any() fulfills with the first fulfilled promise and rejects if all promises reject.",
      ],
    },
    {
      id: 19,
      question: "What is async/await in JavaScript?",
      answer: [
        "async/await is a cleaner way to write asynchronous code using Promises.",
        "An async function always returns a Promise.",
        "await pauses execution inside the async function until the Promise settles, without blocking the JavaScript thread.",
        "We commonly use try/catch to handle errors.",
        "Example:\nasync function getUsers() {\n  try {\n    const response = await fetch('/api/users');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.log(error);\n  }\n}",
      ],
    },
    {
      id: 20,
      question:
        "What is the difference between synchronous and asynchronous JavaScript?",
      answer: [
        "Synchronous code executes one operation at a time and waits for each operation to finish.",
        "Asynchronous code allows operations like API calls and timers to complete without blocking the main JavaScript execution.",
        "Example: fetch() is asynchronous, while a normal variable assignment is synchronous.",
      ],
    },
    {
      id: 21,
      question: "What is debouncing in JavaScript?",
      answer: [
        "Debouncing delays function execution until a specified time has passed without another call.",
        "If the function is called again before the delay ends, the previous timer is reset.",
        "It is commonly used in search inputs to avoid making API calls on every keystroke.",
        "Example:\nfunction debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}",
      ],
    },
    {
      id: 22,
      question: "What is throttling in JavaScript?",
      answer: [
        "Throttling limits how frequently a function can execute within a specific time interval.",
        "Even if the event occurs many times, the function executes at most once per interval.",
        "It is useful for scroll, resize, and mouse movement events.",
        "Example:\nfunction throttle(fn, delay) {\n  let lastCall = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastCall >= delay) {\n      lastCall = now;\n      fn(...args);\n    }\n  };\n}",
      ],
    },
    {
      id: 23,
      question: "What is event delegation in JavaScript?",
      answer: [
        "Event delegation means attaching one event listener to a parent element instead of adding listeners to every child.",
        "It works because events like click bubble from child elements to their ancestors.",
        "We can use event.target to identify which child triggered the event.",
        "It is useful for dynamically created elements and reducing event listeners.",
      ],
    },
    {
      id: 24,
      question: "What is event bubbling and event capturing?",
      answer: [
        "Event capturing is when an event travels from the document down to the target element.",
        "Event bubbling is when an event travels from the target element back up through its ancestors.",
        "By default, most event listeners use the bubbling phase.",
        "We can enable capturing using addEventListener('click', handler, true).",
      ],
    },
    {
      id: 25,
      question:
        "What is the difference between localStorage, sessionStorage, and cookies?",
      answer: [
        "localStorage stores data without an automatic expiration and keeps it across browser sessions.",
        "sessionStorage stores data for the current browser tab session.",
        "Cookies can have expiration dates and are automatically sent with matching HTTP requests.",
        "localStorage and sessionStorage store string values, so objects need JSON.stringify() and JSON.parse().",
      ],
    },
    {
      id: 26,
      question: "What are prototypes and prototypal inheritance?",
      answer: [
        "Every JavaScript object has an internal prototype link to another object or null.",
        "When we access a property that does not exist on an object, JavaScript searches its prototype chain.",
        "This allows objects to share properties and methods through inheritance.",
        'Example:\nconst user = {\n  greet() {\n    return "Hello";\n  }\n};\n\nconst admin = Object.create(user);\nconsole.log(admin.greet()); // Hello',
      ],
    },
    {
      id: 27,
      question:
        "What is the difference between primitive and reference data types?",
      answer: [
        "Primitive types include string, number, boolean, undefined, null, bigint, and symbol.",
        "Primitive values are copied by value.",
        "Objects, arrays, and functions are reference types. Assigning them copies the reference, not the object itself.",
        'Example:\nconst a = { name: "Divya" };\nconst b = a;\nb.name = "Rahul";\nconsole.log(a.name); // Rahul',
      ],
    },
    {
      id: 28,
      question: "What is the difference between Set and Map?",
      answer: [
        "Set stores unique values and automatically removes duplicates.",
        "Map stores key-value pairs, where keys can be of any data type.",
        "Set is useful for removing duplicate values, while Map is useful for storing and accessing data using keys.",
        'Example:\nconst unique = new Set([1, 2, 2, 3]);\nconst userMap = new Map();\nuserMap.set("name", "Divya");',
      ],
    },
    {
      id: 29,
      question: "What is optional chaining and nullish coalescing?",
      answer: [
        "Optional chaining (?.) safely accesses nested properties without throwing an error when an intermediate value is null or undefined.",
        "Nullish coalescing (??) provides a default value only when the left side is null or undefined.",
        "Example:\nconst user = { profile: null };\nconsole.log(user.profile?.name); // undefined\nconsole.log(user.age ?? 25); // 25",
      ],
    },
    {
      id: 30,
      question:
        "What is the difference between JSON.stringify() and JSON.parse()?",
      answer: [
        "JSON.stringify() converts a JavaScript value into a JSON string.",
        "JSON.parse() converts a valid JSON string back into a JavaScript value.",
        "They are commonly used when storing objects in localStorage or exchanging data with APIs.",
        'Example:\nconst user = { name: "Divya" };\nconst str = JSON.stringify(user);\nconst obj = JSON.parse(str);',
      ],
    },
  ],
  React: [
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
  Node: [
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
  expMdb: [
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
  SQL: [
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
  Next: [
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
  AI: [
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
  Python: [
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
  HR: [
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
