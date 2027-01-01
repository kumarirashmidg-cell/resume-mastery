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
      id: 11,
      question: "What do you know about our company?",
      answer: [
        "From my research, I understand that your company works in the [company's domain] domain.",
        "I also explored your website and learned about your products and services.",
        "I found the work and opportunities relevant to my experience and interests.",
        "That's one of the reasons I'm interested in this position.",
      ],
    },
    {
      id: 12,
      question: "Why did you leave your previous company?",
      answer: [
        "My previous company went through a layoff in March 2026, and my position was affected.",
        "It was a company-level decision and not related to my performance.",
        "After that, I focused on my recovery and continued improving my technical skills.",
        "Now I'm fully focused on getting back into a full-time development role.",
      ],
    },
    {
      id: 13,
      question: "Can you explain the gap in your employment?",
      answer: [
        "I had an accident in March 2026, which required some recovery time.",
        "During that period, I focused on my recovery and continued learning whenever possible.",
        "I also worked on improving my development skills and staying connected with the latest technologies.",
        "Now I'm actively looking for opportunities to continue my career in software development.",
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
