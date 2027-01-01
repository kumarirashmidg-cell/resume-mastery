const makeQuestionBank = (entries) =>
  entries.map(([question, answer], index) => ({
    id: index + 1,
    question,
    answer,
  }));

const questions = {
  KT: [
    {
      id: 1,
      question: "Karnataka Tourism Overview",
      answer: [
        "I worked on the Karnataka Tourism website. It is a tourism portal where users can explore different tourist places, historical locations, attractions, events and travel experiences in Karnataka.",
        "My main responsibility was building reusable UI components and dynamic pages. For example, instead of creating separate pages for every tourist destination, I implemented URL-driven dynamic pages, where the page content was fetched based on the URL slug.",
        "I integrated GraphQL APIs to fetch the required data, such as destination details, images, descriptions and other content. I also worked on responsive layouts, navigation, reusable components and cross-browser compatibility, In initial phase of development,  I developed the frontend from scratch using Next.js, React.js, TypeScript and GraphQL.",
        "Overall, my responsibility was to build a responsive, reusable and dynamic tourism website that could support different types of tourism content.",
      ],
    },
    {
      id: 2,
      question: "Why did you use GraphQL instead of REST API?",
      answer: [
        "We used GraphQL because the website had multiple content-driven pages, and different pages required different combinations of data.",
        "For example, a destination page needed its name, description, images and attractions, whereas the homepage needed featured destinations, events and announcements.",
        "With GraphQL, we could request only the fields required by a particular page instead of receiving a fixed response containing unnecessary data.",
        "It also provided a single endpoint for different types of queries, which made frontend API integration more flexible.",
      ],
    },
    {
      id: 3,
      question: "Why did you choose Next.js instead of React.js?",
      answer: [
        "senior developer were chosen Next.js because Karnataka Tourism was a content-based website where SEO and page loading performance were important.",
        "React.js is a library mainly used for building user interfaces, whereas Next.js is a framework built on top of React that provides additional features.",
        "With Next.js, we got features like server-side rendering, static site generation, file-based routing and built-in image optimization.",
        "Since the website had multiple destination pages, blogs and travel-related content, Next.js helped us manage dynamic routing and SEO more effectively.",
        "We have also used React components and hooks within Next.js.",
      ],
    },
    {
      id: 4,
      question: "How did you implement dynamic routing?",
      answer: [
        "We used Next.js dynamic routing to handle pages where the layout remained the same but the content was different.",
        "For example, different destination pages like Coorg, Hampi and Mysuru followed a similar layout.",
        "Instead of creating separate components for every destination, we used a dynamic route parameter.",
        "We extracted the slug from the URL and passed it to the GraphQL query to fetch the corresponding destination details.",
        "Based on the response, we displayed the appropriate title, description, images and other information.",
        "/destinations/coorg - /destinations/hampi - /destinations/mysuru",
        "Benifit is like -  We don't need to create separate pages for every destination. We can reuse the same component and display different content based on the URL.",
      ],
    },
    {
      id: 5,
      question: "How did you integrate GraphQL with Next.js?",
      answer: [
        "We integrated GraphQL APIs to fetch dynamic content from the backend.",
        "We defined queries based on the data required by different pages.",
        "For example, on a destination details page, we needed information like destination name, description, images and attractions.",
        "We passed the destination slug as a query variable to fetch the relevant data.",
        "After receiving the response, we mapped the data into reusable React components and displayed it on the UI.",
      ],
    },
    {
      id: 6,
      question: "How did you optimize the website's performance?",
      answer: [
        "While working on the Karnataka Tourism website, I focused on improving page loading time and reducing unnecessary resource usage.",
        "We used the Next.js Image component to optimize images, specify proper dimensions and load images efficiently.",
        "We used lazy loading for images and components that were not immediately visible on the screen.",
        "We avoided unnecessary API calls by reusing already fetched data across components instead of requesting the same data multiple times.",
        "Since we were using GraphQL, we fetched only the required fields instead of unnecessary data.",
        "We also used reusable components and optimized the rendering to avoid unnecessary re-renders.",
        "Overall, these optimizations helped improve the website's loading performance and user experience.",
      ],
    },
    {
      id: 7,
      question:
        "How did you handle SSR, SSG and ISR in Next.js in Karnataka tourism?",
      answer: [
        "In Next.js, we have different rendering strategies like SSR, SSG and ISR. We had choose them based on how frequently the page data changes.",
        "SSR: The page is generated on the server for every request. I would use it when we need the latest data on every page visit.",
        "SSG: The page is generated at build time. It is useful for pages where content doesn't change frequently, like destination details.",
        "ISR: It works like static generation, but allows the page to update after a specific time without rebuilding the entire website.",
        "For a tourism website like Karnataka Tourism, I were use SSG or ISR for pages like destinations, attractions and travel guides because their content doesn't change frequently.",
        "For frequently changing information, like events or announcements, we were use SSR because the latest data is required on every request.",
        "So, the rendering strategy depends on the type of content and how frequently it changes.",
      ],
    },
    {
      id: 8,
      question: "How did you handle SEO in Next.js?",
      answer: [
        "Since it was a tourism website, SEO was important because we wanted destination and travel-related pages to be easily discoverable on Google.",
        "We used Next.js metadata to manage page titles and descriptions.",
        "We added proper headings and alt text to images.",
        "We used server-side rendering or static generation where appropriate so that page content was available in the initial HTML.",
      ],
    },
    {
      id: 9,
      question: "What is GraphQL?",
      answer: [
        "GraphQL is a query language for APIs. It allows the frontend to request only the data it needs from the backend.",
        "For example, on a destination page, if I need the destination name, description and images, I can request all these fields in a single query.",
        "This helps avoid unnecessary data fetching and gives more flexibility to the frontend.",
      ],
    },
    {
      id: 10,
      question: "What are Queries and Mutations in GraphQL?",
      answer: [
        "Queries are used to fetch data from the backend, whereas mutations are used to create, update or delete data.",
        "For example, fetching destination details is a query, and updating destination information from an admin panel is a mutation.",
      ],
    },
    {
      id: 11,
      question: "What is a GraphQL Schema?",
      answer: [
        "A GraphQL schema defines the structure of the API. It specifies what data is available, what fields are included in each data type, and which queries and mutations are supported.",
        "For example, a Destination type can define fields like ID, name, description and image. It acts as a contract between the frontend and backend.",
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
  JS: makeQuestionBank([
    [
      "Closure",
      [
        "A closure retains access to its lexical scope after the outer function returns.",
        "Useful for callbacks and private state; avoid unintentionally retaining large object graphs.",
      ],
    ],
    [
      "Lexical Scope",
      [
        "Scope is determined by where functions and blocks are written.",
        "Identifier lookup walks outward through the lexical environment chain.",
      ],
    ],
    [
      "Hoisting",
      [
        "Declarations are processed before their scope executes.",
        "Function declarations are initialized; var is initialized to undefined, while let/const stay uninitialized until declaration.",
      ],
    ],
    [
      "Temporal Dead Zone",
      [
        "The TDZ is the period from entering a block until a let/const declaration executes.",
        "Accessing the binding during this period throws ReferenceError.",
      ],
    ],
    [
      "var, let, const",
      [
        "var is function-scoped; let and const are block-scoped.",
        "const prevents rebinding, not mutation of an object it references.",
      ],
    ],
    [
      "this Binding",
      [
        "In a regular function, this depends on how the function is called.",
        "Arrow functions capture this lexically; methods can lose their receiver when detached.",
      ],
    ],
    [
      "call, apply, bind",
      [
        "call invokes with arguments individually; apply accepts an argument array.",
        "bind returns a new function with this and optional leading arguments fixed.",
      ],
    ],
    [
      "Prototype Chain",
      [
        "Objects can delegate property lookup to another object through their prototype.",
        "Lookup continues up the chain until a property is found or the chain ends.",
      ],
    ],
    [
      "Event Loop",
      [
        "JavaScript runs synchronous work on the call stack; host APIs handle asynchronous operations.",
        "The event loop schedules queued callbacks when the stack is clear.",
      ],
    ],
    [
      "Microtasks",
      [
        "Promise reactions and queueMicrotask callbacks run in the microtask queue.",
        "The queue is drained before the event loop proceeds to the next task.",
      ],
    ],
    [
      "Promises",
      [
        "A promise represents an eventual fulfillment value or rejection reason.",
        "Return values and thrown errors in then/catch handlers determine the next promise state.",
      ],
    ],
    [
      "async/await",
      [
        "async functions always return a promise; await pauses that function until a promise settles.",
        "Use try/catch for awaited failures and avoid serial awaits for independent work.",
      ],
    ],
    [
      "Promise Combinators",
      [
        "all rejects on the first rejection; allSettled waits for every outcome.",
        "race settles with the first settled input; any fulfills with the first fulfillment.",
      ],
    ],
    [
      "Equality",
      [
        "=== compares without type coercion; == applies coercion rules before comparison.",
        "Prefer strict equality unless coercion is deliberately part of the logic.",
      ],
    ],
    [
      "Type Coercion",
      [
        "Operators can convert values implicitly, such as strings during + and numbers during subtraction.",
        "Use explicit conversions at boundaries to make intent predictable.",
      ],
    ],
    [
      "null and undefined",
      [
        "undefined usually represents a missing or uninitialized value; null is an intentional empty value.",
        "Use explicit checks when zero, false, or an empty string are valid values.",
      ],
    ],
    [
      "NaN",
      [
        "NaN represents an invalid numeric result and is unequal to every value, including itself.",
        "Use Number.isNaN(value) to test it without coercing other types.",
      ],
    ],
    [
      "Map and Object",
      [
        "Map accepts keys of any type and preserves insertion order.",
        "Objects are commonly used for records with string or symbol keys and prototype behavior.",
      ],
    ],
    [
      "Set",
      [
        "Set stores unique values and preserves insertion order.",
        "It is useful for deduplication and membership checks.",
      ],
    ],
    [
      "WeakMap",
      [
        "WeakMap keys are objects held weakly, so the map does not keep otherwise unreachable keys alive.",
        "It is useful for metadata associated with object lifetimes; it is not enumerable.",
      ],
    ],
    [
      "Shallow and Deep Copy",
      [
        "A shallow copy duplicates only the outer container; nested references remain shared.",
        "A deep copy duplicates nested data too, but must handle supported types and cycles correctly.",
      ],
    ],
    [
      "Spread and Rest",
      [
        "Spread expands iterable or object properties into a new expression.",
        "Rest gathers remaining arguments or properties into an array or object.",
      ],
    ],
    [
      "Destructuring",
      [
        "Destructuring extracts values from arrays or properties from objects into bindings.",
        "Defaults apply to undefined values; nested patterns should be kept readable.",
      ],
    ],
    [
      "Array Methods",
      [
        "map transforms each item; filter selects items; reduce accumulates a result.",
        "Prefer immutable transformations when the original array is shared with other code.",
      ],
    ],
    [
      "Debounce",
      [
        "Debounce delays work until calls have stopped for a configured interval.",
        "Useful for search input; cancel pending work when the component or task is disposed.",
      ],
    ],
    [
      "Throttle",
      [
        "Throttle limits how often a function can run during repeated calls.",
        "Useful for scroll or resize handlers where periodic updates are sufficient.",
      ],
    ],
    [
      "Event Delegation",
      [
        "Attach one listener to a common ancestor and use event.target or closest() to identify the source.",
        "It reduces listeners and works well for dynamically added descendants.",
      ],
    ],
    [
      "Event Propagation",
      [
        "Events generally travel through capture, target, and bubble phases.",
        "stopPropagation stops further propagation; preventDefault cancels a default action when allowed.",
      ],
    ],
    [
      "ES Modules",
      [
        "import/export define statically analyzable module dependencies and bindings.",
        "Modules are evaluated once per module graph and their exports are live bindings.",
      ],
    ],
    [
      "Memory Leaks",
      [
        "Leaks occur when unused objects remain reachable, often through listeners, timers, or caches.",
        "Remove subscriptions and timers during cleanup and profile heap growth over repeated actions.",
      ],
    ],
  ]),
  React: makeQuestionBank([
    [
      "JSX",
      [
        "JSX is syntax transformed into React element creation calls.",
        "Expressions use braces; values are escaped by default, while raw HTML requires deliberate sanitization.",
      ],
    ],
    [
      "Virtual DOM",
      [
        "React elements describe the UI; they are not a second browser DOM.",
        "React compares rendered output and commits the necessary host updates.",
      ],
    ],
    [
      "Reconciliation",
      [
        "Reconciliation matches elements between renders to determine what changed.",
        "Element type, tree position, and keys influence whether state is preserved or reset.",
      ],
    ],
    [
      "Keys",
      [
        "Keys give sibling elements stable identity when lists change.",
        "Use stable data IDs rather than indexes for reorderable lists.",
      ],
    ],
    [
      "Props and State",
      [
        "Props are inputs from a parent; state is data managed by a component.",
        "Treat both as immutable and derive values instead of duplicating state unnecessarily.",
      ],
    ],
    [
      "State Updates",
      [
        "A state setter schedules a render; it does not change the current render's value.",
        "Use functional updates when the next value depends on the previous value.",
      ],
    ],
    [
      "Batching",
      [
        "React batches related state updates to reduce renders.",
        "Do not rely on a render happening between setters; use effects or explicit state transitions when needed.",
      ],
    ],
    [
      "useEffect",
      [
        "useEffect synchronizes a component with external systems after commit.",
        "It is not needed for values that can be calculated during rendering.",
      ],
    ],
    [
      "Effect Cleanup",
      [
        "An effect may return cleanup to unsubscribe, clear timers, or abort work.",
        "React runs cleanup before re-running the effect and when the component unmounts.",
      ],
    ],
    [
      "Effect Dependencies",
      [
        "Dependencies describe reactive values used by an effect.",
        "Keep the dependency list accurate; restructure code rather than suppressing needed dependencies.",
      ],
    ],
    [
      "useRef",
      [
        "useRef stores a mutable value that persists across renders without triggering a render.",
        "It also provides access to DOM nodes after they are committed.",
      ],
    ],
    [
      "useMemo",
      [
        "useMemo caches a calculated value until dependencies change.",
        "Use it for measured expensive calculations, not to make incorrect logic appear stable.",
      ],
    ],
    [
      "useCallback",
      [
        "useCallback caches a function identity until dependencies change.",
        "It is useful when stable identity prevents measured child renders or effect reruns.",
      ],
    ],
    [
      "React.memo",
      [
        "React.memo can skip rendering when props compare equal.",
        "It is an optimization, not a guarantee; new object and function props can defeat the comparison.",
      ],
    ],
    [
      "Context",
      [
        "Context shares a value with descendants without passing it through every level.",
        "Split frequently changing values when broad context updates cause unnecessary renders.",
      ],
    ],
    [
      "useReducer",
      [
        "useReducer centralizes state transitions in a reducer function.",
        "It is useful for related state changes or transitions that benefit from explicit actions.",
      ],
    ],
    [
      "Custom Hooks",
      [
        "Custom hooks share stateful logic between components.",
        "They call other hooks and must follow the Rules of Hooks; their state is not shared automatically.",
      ],
    ],
    [
      "Rules of Hooks",
      [
        "Call hooks at the top level of React components or custom hooks.",
        "Do not call them conditionally, in loops, or from ordinary functions.",
      ],
    ],
    [
      "Lifting State",
      [
        "Move state to the closest common owner when multiple components need the same source of truth.",
        "Pass values and event handlers down to coordinate child components.",
      ],
    ],
    [
      "Composition",
      [
        "Compose components by passing elements or components as props, often through children.",
        "Composition can share layout and behavior without deep inheritance or oversized components.",
      ],
    ],
    [
      "Rerenders",
      [
        "A component renders when its state, context, or relevant parent inputs change.",
        "Profile before optimizing; keep state near where it is used and avoid needless derived state.",
      ],
    ],
    [
      "Error Boundaries",
      [
        "Error boundaries catch rendering errors in descendant trees and show fallback UI.",
        "They do not catch event-handler errors or arbitrary asynchronous failures.",
      ],
    ],
    [
      "Suspense",
      [
        "Suspense displays a fallback while a supported child suspends.",
        "It can coordinate loading UI for lazy components and supported data frameworks.",
      ],
    ],
    [
      "Lazy Loading",
      [
        "React.lazy loads a component when it is first rendered.",
        "Wrap the lazy component in Suspense and split code along useful UI boundaries.",
      ],
    ],
    [
      "Portals",
      [
        "A portal renders children into a DOM node outside the parent DOM hierarchy.",
        "React context and event propagation still follow the React tree.",
      ],
    ],
    [
      "StrictMode",
      [
        "StrictMode enables development-only checks that reveal unsafe patterns.",
        "Some render and effect paths may run more than once in development to expose missing cleanup.",
      ],
    ],
    [
      "Controlled Inputs",
      [
        "A controlled input gets its current value from React state and updates through onChange.",
        "Keep the value type consistent and avoid switching between controlled and uncontrolled modes.",
      ],
    ],
    [
      "List Rendering",
      [
        "Render collections with map and provide stable keys for each sibling.",
        "Keep empty, loading, and error states explicit instead of relying on missing data.",
      ],
    ],
    [
      "useTransition",
      [
        "useTransition marks updates as non-urgent so urgent interactions can stay responsive.",
        "Use the pending state to communicate that a transition is still rendering.",
      ],
    ],
    [
      "Hydration",
      [
        "Hydration attaches React behavior to HTML rendered on the server.",
        "The initial client render must match server output; avoid browser-only values during that render.",
      ],
    ],
  ]),
  Node: makeQuestionBank([
    [
      "Node.js Runtime",
      [
        "Node.js runs JavaScript on V8 and provides server-side APIs.",
        "Its event-driven model is effective for I/O-heavy workloads, not CPU work that blocks the event loop.",
      ],
    ],
    [
      "Event Loop",
      [
        "The event loop coordinates timers, I/O callbacks, polling, and other phases.",
        "Long synchronous work blocks progress and delays unrelated requests.",
      ],
    ],
    [
      "Microtasks",
      [
        "Promise callbacks and queueMicrotask run as microtasks.",
        "Node also has process.nextTick; excessive nextTick work can starve I/O.",
      ],
    ],
    [
      "Blocking Work",
      [
        "Synchronous CPU-heavy code blocks the main JavaScript thread.",
        "Move expensive computation to worker threads or a separate service when profiling justifies it.",
      ],
    ],
    [
      "Streams",
      [
        "Streams process data incrementally instead of buffering the entire payload.",
        "Readable, writable, duplex, and transform streams cover common data flows.",
      ],
    ],
    [
      "Backpressure",
      [
        "Backpressure slows a producer when a consumer cannot keep up.",
        "Use pipe/pipeline or respect write() returning false and wait for drain.",
      ],
    ],
    [
      "Buffers",
      [
        "Buffer represents bytes and is used for binary data and I/O.",
        "Specify encodings deliberately and validate sizes when handling untrusted payloads.",
      ],
    ],
    [
      "EventEmitter",
      [
        "EventEmitter provides named events with synchronous listener invocation.",
        "Remove listeners when their owner is disposed to prevent leaks and duplicate work.",
      ],
    ],
    [
      "CommonJS and ESM",
      [
        "CommonJS uses require/module.exports; ESM uses import/export.",
        "Choose one module system consistently and account for package type and interop rules.",
      ],
    ],
    [
      "Middleware",
      [
        "Middleware runs in request order and can inspect or change request/response state.",
        "In Express, call next(), send a response, or pass an error to next(error).",
      ],
    ],
    [
      "Error Handling",
      [
        "Use centralized error middleware and pass asynchronous failures into the request error pipeline.",
        "Return safe client messages while logging diagnostic details on the server.",
      ],
    ],
    [
      "REST APIs",
      [
        "Design resources and HTTP methods around stable domain operations.",
        "Use appropriate status codes, validation, pagination, and consistent error shapes.",
      ],
    ],
    [
      "Input Validation",
      [
        "Validate and normalize request data at the API boundary.",
        "Enforce schema, size, and business constraints before using values in queries or services.",
      ],
    ],
    [
      "Authentication",
      [
        "Authentication establishes the caller's identity; authorization checks permitted actions.",
        "Protect tokens, validate expiry and signature, and avoid trusting client-provided roles.",
      ],
    ],
    [
      "Sessions and JWTs",
      [
        "Server sessions store revocable session state; JWTs carry signed claims.",
        "Choose based on revocation, storage, scale, and operational needs; neither removes authorization checks.",
      ],
    ],
    [
      "Environment Variables",
      [
        "Environment variables separate deployment configuration from source code.",
        "Validate required settings at startup and never commit credentials.",
      ],
    ],
    [
      "Worker Threads",
      [
        "Worker threads run JavaScript in parallel for CPU-intensive tasks.",
        "They have communication and memory costs; reuse a pool instead of spawning one per request.",
      ],
    ],
    [
      "Child Processes",
      [
        "Child processes run external commands or separate Node processes.",
        "Use argument arrays rather than shell-concatenated input and handle exit, errors, and output streams.",
      ],
    ],
    [
      "Cluster and Scaling",
      [
        "Multiple processes can use multiple CPU cores and improve throughput.",
        "Use a process manager or platform orchestration and keep per-process state out of shared workflows.",
      ],
    ],
    [
      "Graceful Shutdown",
      [
        "Stop accepting new work, finish or time out in-flight requests, then close dependencies.",
        "Handle termination signals and set a bounded shutdown deadline.",
      ],
    ],
    [
      "Database Pooling",
      [
        "A pool reuses a bounded number of database connections.",
        "Release connections in finally blocks and size pools with database capacity in mind.",
      ],
    ],
    [
      "Transactions",
      [
        "Transactions group related database operations into one atomic unit.",
        "Keep transactions short and handle rollback, retries, and isolation behavior explicitly.",
      ],
    ],
    [
      "Caching",
      [
        "Cache frequently reused data when its freshness requirements are understood.",
        "Define TTL/invalidation and behavior on cache miss or cache outage.",
      ],
    ],
    [
      "Rate Limiting",
      [
        "Rate limiting bounds request volume per user, key, or network source.",
        "Use a shared store for multiple instances and return a clear 429 response.",
      ],
    ],
    [
      "CORS",
      [
        "CORS is a browser policy controlling cross-origin script access.",
        "Allow only trusted origins and methods; it is not authentication or server-side access control.",
      ],
    ],
    [
      "Security Headers",
      [
        "Use security headers such as content security policy and frame restrictions where appropriate.",
        "Also validate input, parameterize queries, and keep dependencies updated.",
      ],
    ],
    [
      "File Uploads",
      [
        "Enforce size and type limits and treat client filenames as untrusted.",
        "Store uploads outside executable paths and scan or process them safely.",
      ],
    ],
    [
      "Logging",
      [
        "Log structured, request-correlated events with useful operational context.",
        "Redact credentials, tokens, and sensitive personal data.",
      ],
    ],
    [
      "Testing",
      [
        "Unit-test business logic and integration-test routes and dependencies.",
        "Use deterministic fixtures and isolate external services in focused tests.",
      ],
    ],
    [
      "Performance Profiling",
      [
        "Measure latency, CPU, memory, and event-loop delay before optimizing.",
        "Use profiles to find hot paths and load tests to validate capacity changes.",
      ],
    ],
  ]),
  Exp: [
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
  Mongo: [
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
  SQL: makeQuestionBank([
    [
      "Relational Model",
      [
        "Data is organized into tables of rows and columns with defined relationships.",
        "Constraints and keys help maintain valid, consistent data.",
      ],
    ],
    [
      "Primary Key",
      [
        "A primary key uniquely identifies each row and cannot be null.",
        "Choose stable keys and avoid unnecessarily wide composite keys.",
      ],
    ],
    [
      "Foreign Key",
      [
        "A foreign key enforces a relationship to a referenced key.",
        "It can prevent orphaned records; deletion behavior should match domain rules.",
      ],
    ],
    [
      "Normalization",
      [
        "Normalization reduces duplicated facts and update anomalies.",
        "Denormalize selectively when measured read patterns justify the consistency trade-off.",
      ],
    ],
    [
      "INNER and OUTER JOIN",
      [
        "INNER JOIN returns matching rows; LEFT JOIN keeps every left row with nulls for missing matches.",
        "Join predicates should reflect the intended relationship to avoid duplicate rows.",
      ],
    ],
    [
      "Index",
      [
        "An index can speed up filtering, joining, and sorting by indexed columns.",
        "It costs storage and write work, so index real query patterns rather than every column.",
      ],
    ],
    [
      "Composite Index",
      [
        "A composite index covers multiple columns in a defined order.",
        "Column order matters; leading columns commonly determine which filters can use the index.",
      ],
    ],
    [
      "Covering Index",
      [
        "A covering index contains all columns needed by a query.",
        "It can avoid extra table lookups but increases index size and write cost.",
      ],
    ],
    [
      "Query Plan",
      [
        "A query plan shows how the database intends to access and combine data.",
        "Use EXPLAIN or the engine's analyzer to find scans, poor estimates, and expensive joins.",
      ],
    ],
    [
      "ACID",
      [
        "Atomicity, consistency, isolation, and durability describe transaction guarantees.",
        "Actual behavior depends on the database engine and its configured isolation level.",
      ],
    ],
    [
      "Isolation Levels",
      [
        "Isolation levels trade concurrency against visibility of concurrent changes.",
        "Know the selected engine's behavior rather than assuming identical names mean identical semantics.",
      ],
    ],
    [
      "Dirty and Phantom Reads",
      [
        "A dirty read observes uncommitted data; a phantom read sees new matching rows across repeated queries.",
        "Isolation level and locking/MVCC strategy determine which anomalies are possible.",
      ],
    ],
    [
      "Deadlocks",
      [
        "A deadlock occurs when transactions wait on each other's locks in a cycle.",
        "Keep transactions short, access resources consistently, and retry transactions chosen as victims.",
      ],
    ],
    [
      "GROUP BY and HAVING",
      [
        "GROUP BY forms groups for aggregate calculations.",
        "WHERE filters input rows before grouping; HAVING filters groups after aggregation.",
      ],
    ],
    [
      "Window Functions",
      [
        "Window functions calculate across related rows without collapsing them into one row per group.",
        "PARTITION BY defines groups and ORDER BY defines row order within each window.",
      ],
    ],
    [
      "Common Table Expressions",
      [
        "A CTE names a subquery for a single statement and can improve readability.",
        "Recursive CTEs can process hierarchical or sequential data when supported.",
      ],
    ],
    [
      "Subquery and JOIN",
      [
        "A subquery expresses a nested result; a join combines related rows.",
        "The optimizer may transform either form, so compare plans and preserve clear semantics.",
      ],
    ],
    [
      "EXISTS and IN",
      [
        "EXISTS checks whether a correlated result contains any row.",
        "IN compares against a set; account for null semantics and use plans for large inputs.",
      ],
    ],
    [
      "NULL Semantics",
      [
        "NULL represents an unknown or missing value and does not compare equal with =.",
        "Use IS NULL and understand three-valued logic in filters and joins.",
      ],
    ],
    [
      "UNION and UNION ALL",
      [
        "UNION combines compatible result sets and removes duplicates.",
        "UNION ALL keeps duplicates and is generally cheaper when deduplication is unnecessary.",
      ],
    ],
    [
      "Pagination",
      [
        "Offset pagination is simple but can become expensive and unstable on changing data.",
        "Keyset pagination uses a stable ordered cursor for efficient deep traversal.",
      ],
    ],
    [
      "Constraints",
      [
        "NOT NULL, UNIQUE, CHECK, and foreign-key constraints enforce data rules in the database.",
        "Database constraints protect integrity across all application writers.",
      ],
    ],
    [
      "Views",
      [
        "A view stores a query definition and presents it as a virtual table.",
        "A materialized view stores results and requires refresh or maintenance.",
      ],
    ],
    [
      "Upsert",
      [
        "An upsert inserts a row or updates it when a defined uniqueness conflict occurs.",
        "Use the database's atomic conflict handling instead of a race-prone read-then-write sequence.",
      ],
    ],
    [
      "DELETE, TRUNCATE, DROP",
      [
        "DELETE removes selected rows; TRUNCATE removes all rows using engine-specific semantics.",
        "DROP removes the object itself; transaction and identity behavior varies by database.",
      ],
    ],
    [
      "Schema Migrations",
      [
        "Migrations version and apply database schema changes in a known order.",
        "Plan compatibility for rolling deploys and use backups or rollback strategies for risky changes.",
      ],
    ],
    [
      "Optimistic Locking",
      [
        "Optimistic locking detects concurrent updates using a version or timestamp column.",
        "Reject or retry when the version changed since the row was read.",
      ],
    ],
    [
      "Index Selectivity",
      [
        "Selectivity describes how effectively a column narrows the matching rows.",
        "Low-cardinality indexes may be less useful alone; verify actual plans and workload.",
      ],
    ],
    [
      "Query Tuning",
      [
        "Reduce unnecessary rows and columns, use appropriate indexes, and avoid repeated round trips.",
        "Measure with representative data and execution plans before and after changes.",
      ],
    ],
    [
      "Partitioning",
      [
        "Partitioning splits a large table into manageable pieces by a chosen key.",
        "It helps only when queries align with partition pruning and operational needs justify it.",
      ],
    ],
  ]),
  Next: makeQuestionBank([
    ["App Router", ["The App Router uses the app directory and nested route segments.", "It supports layouts, Server Components, streaming, and route-level loading/error UI."]],
    ["Pages and App Routers", ["The Pages Router uses pages and its data-fetching APIs; the App Router uses nested layouts and React Server Components.", "Choose one routing model per route and follow its conventions."]],
    ["Layouts", ["Layouts provide shared UI for a route segment and its descendants.", "Nested layouts preserve shared structure during navigation."]],
    ["Route Groups", ["Parenthesized folders organize routes without adding a URL segment.", "They help separate layouts or sections while keeping public paths unchanged."]],
    ["Dynamic Routes", ["Dynamic segments such as [id] match variable path values.", "Validate and authorize the segment before loading or mutating its resource."]],
    ["Server Components", ["Server Components render on the server and can access server-side resources.", "They reduce client JavaScript when interaction is not needed in that component."]],
    ["Client Components", ["Client Components support state, effects, and browser event handling.", "Use the client boundary only where interactivity is needed to limit shipped JavaScript."]],
    ["use client", ["The directive marks a client entry point and its imported component subtree.", "Keep secrets and server-only modules out of client code."]],
    ["Server Actions", ["Server Actions expose server-side functions for mutations through supported React/Next workflows.", "Validate input and authorize every action; the client is not a trusted caller."]],
    ["Route Handlers", ["Route Handlers implement HTTP methods in route.ts files in the App Router.", "They are useful for API endpoints and can set headers, status codes, and response bodies."]],
    ["Data Fetching", ["Server-side fetch can load data close to rendering and avoid exposing credentials.", "Choose caching and revalidation behavior deliberately for each data source."]],
    ["Fetch Caching", ["Next.js can cache server fetch results according to the framework's cache options.", "Do not assume user-specific data is safe to share through a cache."]],
    ["Revalidation", ["Time-based or on-demand revalidation refreshes cached content.", "Select invalidation tags or paths that match the data dependencies."]],
    ["SSR, SSG, ISR", ["SSR renders for a request; SSG pre-renders at build time; ISR refreshes static output after deployment.", "Pick based on freshness, personalization, and request cost."]],
    ["Static and Dynamic Rendering", ["Static rendering can reuse output across requests; dynamic rendering depends on request-time data.", "Request APIs and uncached data can change rendering behavior, so verify the route configuration."]],
    ["Hydration", ["Hydration attaches client behavior to server-rendered HTML.", "Keep initial server and client output deterministic to prevent mismatch warnings."]],
    ["Streaming", ["Streaming sends rendered segments as they become ready.", "It can improve time to useful content when paired with Suspense boundaries."]],
    ["Loading UI", ["A loading file or Suspense boundary can show fallback UI while a segment loads.", "Keep fallbacks stable and sized to reduce layout shift."]],
    ["Error UI", ["Error boundaries provide route-level fallback UI for rendering failures.", "Expose recovery actions while logging diagnostic details server-side."]],
    ["notFound and redirect", ["notFound terminates rendering with a not-found response for a segment.", "redirect changes navigation flow; validate authorization before redirecting protected routes."]],
    ["Metadata", ["Metadata APIs define page titles, descriptions, and social preview information.", "Generate route-specific metadata from validated data without leaking private content."]],
    ["Image Optimization", ["next/image can resize and optimize images and reduce layout shifts when dimensions are known.", "Use remote image configuration carefully and size assets for their rendered use."]],
    ["Font Optimization", ["Next font utilities can self-host and optimize fonts at build time.", "Load only needed families and weights to reduce render-blocking asset work."]],
    ["Middleware", ["Middleware runs before a request reaches a route and can rewrite, redirect, or set headers.", "Keep it fast and avoid treating it as the sole authorization boundary."]],
    ["Environment Variables", ["Server-only variables stay on the server; NEXT_PUBLIC variables are exposed to browser bundles.", "Never prefix secrets with NEXT_PUBLIC and validate configuration at startup."]],
    ["Cookies and Headers", ["Server-side APIs can read request cookies and headers where supported.", "Treat their values as untrusted input and avoid caching personalized responses publicly."]],
    ["Parallel Routes", ["Parallel routes render multiple named slots within one layout.", "They support coordinated dashboard or modal regions with independent route state."]],
    ["Intercepting Routes", ["Intercepting routes can render a route in the current layout context during navigation.", "They are useful for modal navigation while preserving a directly addressable full page."]],
    ["SEO", ["Use semantic HTML, route-specific metadata, canonical URLs, and crawlable content.", "Ensure important content is rendered in a way search crawlers can access."]],
    ["Deployment", ["Build and test with the same runtime and environment assumptions as production.", "Check image handling, cache behavior, serverless limits, and observability on the target platform."]],
  ]),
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
  Python: makeQuestionBank([
    ["Built-in Collections", ["list is mutable and ordered; tuple is immutable; set holds unique values; dict maps keys to values.", "Choose based on mutation, ordering, membership, and lookup needs."]],
    ["Mutable and Immutable", ["Lists and dictionaries are mutable; strings, numbers, and tuples are immutable containers.", "A tuple may still contain mutable objects, so immutability is not always deep."]],
    ["Shallow and Deep Copy", ["A shallow copy creates a new outer container but shares nested references.", "deepcopy recursively copies supported objects and must be used carefully with custom resources."]],
    ["*args and **kwargs", ["*args collects extra positional arguments into a tuple.", "**kwargs collects extra keyword arguments into a dictionary; explicit parameters improve API clarity."]],
    ["LEGB Scope", ["Name lookup checks Local, Enclosing, Global, then Built-in scopes.", "global and nonlocal alter assignment targets; prefer clear return values and state ownership."]],
    ["Decorators", ["A decorator wraps or transforms a function or class.", "functools.wraps preserves useful metadata when writing a function wrapper."]],
    ["Generators", ["A generator yields values lazily and suspends between yields.", "It can reduce memory use for large or streaming datasets."]],
    ["Iterators", ["An iterator implements __iter__ and __next__ and raises StopIteration when exhausted.", "An iterable can create an iterator; many iterables can be traversed more than once."]],
    ["Comprehensions", ["Comprehensions build collections with a compact mapping and optional filtering expression.", "Avoid deeply nested comprehensions when an explicit loop is clearer."]],
    ["Context Managers", ["A context manager manages setup and cleanup around a with block.", "Use contextlib or implement __enter__/__exit__ to release files, locks, or transactions reliably."]],
    ["Exceptions", ["Catch specific exceptions you can handle and let unexpected failures surface.", "Use finally or context managers for cleanup, and preserve the original exception context."]],
    ["GIL", ["In standard CPython builds, the GIL limits simultaneous execution of Python bytecode by threads.", "Threads still help with I/O-bound concurrency; CPU-bound parallel work may use processes or native code."]],
    ["Threading and Multiprocessing", ["Threads share memory and suit many I/O tasks; processes provide separate interpreters and memory.", "Choose based on workload, coordination cost, and deployment constraints."]],
    ["asyncio", ["asyncio runs cooperative asynchronous tasks, commonly for I/O concurrency.", "An await yields control; blocking calls in the event loop stall other tasks."]],
    ["Tasks and Coroutines", ["Calling an async function creates a coroutine; scheduling it as a task lets the event loop run it.", "Cancel and await task cleanup when shutting down or abandoning work."]],
    ["Type Hints", ["Type hints document expected interfaces and help static analysis.", "They are not automatically enforced at runtime; validate untrusted input separately."]],
    ["Dataclasses", ["dataclasses generate common methods such as __init__ and __repr__ from declared fields.", "Use default_factory for mutable defaults and frozen=True when immutable instances are appropriate."]],
    ["Magic Methods", ["Dunder methods integrate objects with Python syntax and protocols.", "Implement the relevant protocol methods instead of relying on type-specific checks."]],
    ["MRO", ["Method Resolution Order defines where Python looks for attributes in an inheritance graph.", "super() follows the MRO and supports cooperative multiple inheritance."]],
    ["Memory Management", ["CPython primarily uses reference counting plus a cyclic garbage collector.", "Unclosed resources need explicit cleanup even if their Python objects are later collected."]],
    ["Dictionary Internals", ["dict is a hash table with average constant-time lookup under typical conditions.", "Keys must be hashable and their hash/equality behavior must remain stable while stored."]],
    ["Equality and Hashing", ["Objects that compare equal must have equal hashes to work correctly as dict keys or set members.", "Mutable value-based objects should not usually be hashable."]],
    ["Virtual Environments", ["A virtual environment isolates project dependencies from other Python installations.", "Pin and reproduce dependencies using the project's chosen packaging workflow."]],
    ["Packages and Imports", ["Packages organize modules and imports follow Python's module search path.", "Avoid import-time side effects and use explicit package boundaries for maintainability."]],
    ["Testing and Mocking", ["Unit tests cover focused behavior; integration tests verify collaborating components.", "Mock external boundaries selectively and assert observable behavior rather than implementation details."]],
    ["Profiling", ["Profile representative workloads to find CPU or memory bottlenecks.", "Optimize measured hot paths and rerun the same workload to verify improvement."]],
    ["lru_cache", ["lru_cache memoizes function results using call arguments as cache keys.", "Use it for stable, repeatable computations and bound cache size when inputs can grow."]],
    ["WSGI and ASGI", ["WSGI is a synchronous server interface; ASGI supports asynchronous applications and long-lived protocols.", "Select a compatible server/framework and avoid blocking async request handlers."]],
    ["Database Transactions", ["Transactions group related database changes and provide commit/rollback behavior.", "Use context managers and keep transactions short to avoid holding locks unnecessarily."]],
    ["Application Configuration", ["Keep configuration separate from code and validate required settings at startup.", "Do not store secrets in source control or expose server-only values to clients."]],
  ]),
  HR: [
    {
      id: 1,
      question: "Tell me about yourself.",
      answer: [
        "Hi, I'm a Full Stack Developer with around 3 years of experience in web development.",
        "I completed my B.Tech from NIT Patna in 2021.",
        "My primary skills are React.js, JavaScript, TypeScript, Next.js, Node.js, Express.js, MongoDB, and MySQL.",
        "In my previous experience, I worked on projects where I handled frontend development, API integration, backend development, and database operations.",
        "I've also worked on improving application performance, building reusable components, and developing user-friendly interfaces.",
        "Currently, I'm looking for a good opportunity where I can use my skills, take more responsibilities, and grow as a developer.",
      ],
    },
    {
      id: 2,
      question: "Explain your current and previous work experience.",
      answer: [
        "I have around 3 years of experience in software development.",
        "I previously worked at Ipsator, where I spent around 2.5 years working mainly on frontend development.",
        "My primary project was IRCTC eCatering, where I developed features using React.js, JavaScript, TypeScript, and Next.js.",
        "I also worked on API integration, state management, performance optimization, and reusable components.",
        "Apart from frontend, I have experience with Node.js, Express.js, MongoDB, and relational databases.",
        "I also worked on an e-learning platform called EchoMind, where I handled both frontend and backend development.",
      ],
    },
    {
      id: 3,
      question: "Why are you looking for a job change?",
      answer: [
        "I'm looking for a new opportunity because I want to grow professionally and explore more challenging projects.",
        "In my previous experience, I gained good knowledge of frontend and backend development.",
        "Now, I want to work on applications where I can take more ownership and contribute to the complete development process.",
        "I'm also looking for an environment where I can improve my technical skills and grow with the team.",
      ],
    },
    {
      id: 4,
      question: "Why should we hire you?",
      answer: [
        "I have around 3 years of practical experience in web development.",
        "I'm comfortable working on both frontend and backend technologies.",
        "I have experience developing real-world applications, integrating APIs, handling databases, and fixing application issues.",
        "I can understand requirements, break them into smaller tasks, and work independently.",
        "I also focus on writing reusable code and improving application performance.",
        "I believe I can contribute to your team and start adding value from the beginning.",
      ],
    },
    {
      id: 5,
      question: "Tell me about your most recent project.",
      answer: [
        "My recent project was an e-learning platform called EchoMind.",
        "It was designed for higher education institutions to manage academic activities and interactions between faculty, advisors, coordinators, and participants.",
        "I worked on both frontend and backend development.",
        "On the frontend, I used React.js and TypeScript to build reusable components and dynamic features.",
        "On the backend, I worked with Node.js, REST APIs, and relational databases.",
        "One interesting feature I implemented was calendar scheduling with Google Calendar integration and real-time updates using WebSockets.",
      ],
    },
    {
      id: 6,
      question: "What are your strengths?",
      answer: [
        "My biggest strength is problem-solving.",
        "I like understanding the actual problem before jumping into the solution.",
        "I'm comfortable learning new technologies and adapting to different requirements.",
        "I also take ownership of my tasks and try to complete them within the given timeline.",
        "Another strength is that I can work on both frontend and backend development.",
      ],
    },
    {
      id: 7,
      question: "What is your weakness?",
      answer: [
        "Sometimes I spend extra time trying to make a solution better, even when a simpler solution would be enough.",
        "I'm working on improving this by prioritizing tasks based on business requirements and deadlines.",
        "I'm learning to balance code quality with delivery time.",
      ],
    },
    {
      id: 8,
      question: "Why do you want to join our company?",
      answer: [
        "I'm interested in joining your company because the role matches my experience and technical skills.",
        "I believe this opportunity will allow me to work on meaningful projects and learn from experienced developers.",
        "I'm also looking for a place where I can take responsibility, contribute to the team, and grow professionally.",
        "I would be happy to bring my experience and contribute to the company's goals.",
      ],
    },
    {
      id: 9,
      question: "What is your expected CTC?",
      answer: [
        "I'm open to discussing the compensation based on the role, responsibilities, and company standards.",
        "My priority is finding a good opportunity where I can contribute and grow.",
        "I would appreciate a fair offer based on my experience and skills.",
      ],
    },
    {
      id: 10,
      question: "Are you available to join immediately?",
      answer: [
        "Yes, I'm available to join immediately.",
        "I don't have any notice period requirements.",
        "If selected, I can complete the joining formalities and start as per the company's requirements.",
      ],
    },
    {
      id: 14,
      question: "Are you comfortable working in a team?",
      answer: [
        "Yes, absolutely.",
        "I enjoy working with a team because it gives us an opportunity to share ideas and learn from each other.",
        "In my previous projects, I collaborated with developers, backend teams, designers, and other stakeholders.",
        "I believe good communication and teamwork are important for delivering a successful project.",
      ],
    },
    {
      id: 15,
      question: "How do you handle pressure and tight deadlines?",
      answer: [
        "I try to stay calm and understand the priority of each task.",
        "First, I break the work into smaller tasks and identify what needs to be completed first.",
        "If I face any blocker, I communicate with the team instead of waiting until the last moment.",
        "My focus is to complete the important tasks on time without compromising the basic code quality.",
      ],
    },
    {
      id: 16,
      question: "Where do you see yourself in the next 3–5 years?",
      answer: [
        "In the next 3–5 years, I see myself as a strong full-stack developer with good technical and problem-solving skills.",
        "I want to gain more experience in system design, application architecture, and backend development.",
        "I would also like to take ownership of important features and eventually guide other developers.",
        "My goal is to grow technically and contribute more to the organization.",
      ],
    },
    {
      id: 17,
      question: "What if you don't know a technology required for the project?",
      answer: [
        "I'm comfortable learning new technologies whenever the project requires them.",
        "First, I try to understand the basic concepts and how that technology fits into the project.",
        "Then I explore its documentation and build small examples to understand it practically.",
        "I believe having strong fundamentals makes it easier to learn new tools and technologies.",
      ],
    },
    {
      id: 18,
      question: "Are you comfortable working from the office?",
      answer: [
        "I'm open to discussing the working arrangement based on the role and company requirements.",
        "I would also like to understand the team's working model and expectations before confirming the arrangement.",
      ],
    },
    {
      id: 19,
      question: "Do you have any questions for us?",
      answer: [
        "Yes, I have a few questions:",
        "Could you tell me more about the project and the technologies the team is currently using?",
        "What would be the main responsibilities for this position?",
        "What are the next steps in the interview process?",
      ],
    },
    {
      id: 20,
      question: "Do you have any other offers in hand?",
      answer: [
        "Currently, I'm actively exploring opportunities and attending interviews.",
        "I'm looking for a role that matches my technical experience and long-term career goals.",
        "If I receive a suitable opportunity, I'll be happy to move forward with the process.",
      ],
    },
  ],
};

export default questions;
