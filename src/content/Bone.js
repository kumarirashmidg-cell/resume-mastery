const questions = [
  {
    "id": 1,
    "question": "What is a closure?",
    "answer": [
      {
        "type": "text",
        "content": "A closure is a function bundled with references to variables from its surrounding lexical scope."
      },
      {
        "type": "text",
        "content": "It lets an inner function access those variables even after the outer function has returned."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2"
      }
    ]
  },
  {
    "id": 2,
    "question": "What is the difference between let, const, and var?",
    "answer": [
      {
        "type": "text",
        "content": "let and const are block-scoped; var is function-scoped."
      },
      {
        "type": "text",
        "content": "A let binding can be reassigned. A const binding cannot be reassigned, though referenced objects can still be mutated."
      },
      {
        "type": "text",
        "content": "var declarations are hoisted and initialized to undefined; let and const remain in the temporal dead zone until declared."
      }
    ]
  },
  {
    "id": 3,
    "question": "How does the event loop work?",
    "answer": [
      {
        "type": "text",
        "content": "JavaScript runs synchronous code on the call stack."
      },
      {
        "type": "text",
        "content": "The host environment handles asynchronous operations and queues callbacks when they complete."
      },
      {
        "type": "text",
        "content": "When the stack is clear, the event loop processes queued work. Promise callbacks (microtasks) run before the next task, such as a timer callback."
      }
    ]
  },
  {
    "id": 4,
    "question": "What is the difference between == and ===?",
    "answer": [
      {
        "type": "text",
        "content": "== compares values after performing type conversion when needed."
      },
      {
        "type": "text",
        "content": "=== compares both value and type without implicit type conversion."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "console.log(5 == \"5\");  // true\nconsole.log(5 === \"5\"); // false"
      }
    ]
  },
  {
    "id": 5,
    "question": "What is the difference between null and undefined?",
    "answer": [
      {
        "type": "text",
        "content": "undefined means a variable has been declared but has not been assigned a value."
      },
      {
        "type": "text",
        "content": "null represents an intentional absence of a value."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "let a;\nlet b = null;\nconsole.log(a); // undefined\nconsole.log(b); // null"
      }
    ]
  },
  {
    "id": 6,
    "question": "What is hoisting in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Hoisting is JavaScript's behavior of processing declarations before executing the code in their scope."
      },
      {
        "type": "text",
        "content": "var declarations are initialized with undefined, while let and const remain in the temporal dead zone."
      },
      {
        "type": "text",
        "content": "Function declarations can be called before their definition."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "console.log(a); // undefined\nvar a = 10;"
      }
    ]
  },
  {
    "id": 7,
    "question": "What is the difference between function declaration and function expression?",
    "answer": [
      {
        "type": "text",
        "content": "A function declaration defines a named function and is hoisted with its implementation."
      },
      {
        "type": "text",
        "content": "A function expression assigns a function to a variable and cannot be used before the variable is initialized."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "function greet() {\n  return \"Hello\";\n}\n\nconst sayHi = function() {\n  return \"Hi\";\n};"
      }
    ]
  },
  {
    "id": 8,
    "question": "What is the difference between arrow functions and regular functions?",
    "answer": [
      {
        "type": "text",
        "content": "Arrow functions do not have their own this; they inherit it from the surrounding scope."
      },
      {
        "type": "text",
        "content": "Regular functions have their own this depending on how they are called."
      },
      {
        "type": "text",
        "content": "Arrow functions cannot be used as constructors with the new keyword."
      },
      {
        "type": "text",
        "content": "Arrow functions also do not have their own arguments object."
      }
    ]
  },
  {
    "id": 9,
    "question": "What is the this keyword in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "this refers to the object associated with the current function call."
      },
      {
        "type": "text",
        "content": "In a regular object method, this usually refers to the object calling the method."
      },
      {
        "type": "text",
        "content": "In an arrow function, this is inherited from its surrounding lexical scope."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const user = {\n  name: \"Divya\",\n  greet() {\n    console.log(this.name);\n  }\n};\nuser.greet(); // Divya"
      }
    ]
  },
  {
    "id": 10,
    "question": "What is the difference between call, apply, and bind?",
    "answer": [
      {
        "type": "text",
        "content": "All three methods allow us to control the value of this inside a function."
      },
      {
        "type": "text",
        "content": "call() invokes a function immediately and accepts arguments individually."
      },
      {
        "type": "text",
        "content": "apply() invokes a function immediately and accepts arguments as an array."
      },
      {
        "type": "text",
        "content": "bind() returns a new function with a fixed this value."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "function greet(city) {\n  console.log(this.name, city);\n}\n\nconst user = { name: \"Divya\" };\ngreet.call(user, \"Patna\");\ngreet.apply(user, [\"Patna\"]);\nconst fn = greet.bind(user, \"Patna\");\nfn();"
      }
    ]
  },
  {
    "id": 11,
    "question": "What is the difference between map(), filter(), and reduce()?",
    "answer": [
      {
        "type": "text",
        "content": "map() transforms each element and returns a new array of the same length."
      },
      {
        "type": "text",
        "content": "filter() returns a new array containing elements that satisfy a condition."
      },
      {
        "type": "text",
        "content": "reduce() processes array elements and combines them into a single result."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const nums = [1, 2, 3, 4];\nnums.map(n => n * 2);      // [2, 4, 6, 8]\nnums.filter(n => n > 2);  // [3, 4]\nnums.reduce((a, b) => a + b, 0); // 10"
      }
    ]
  },
  {
    "id": 12,
    "question": "What is the difference between forEach() and map()?",
    "answer": [
      {
        "type": "text",
        "content": "forEach() executes a callback for every array element but does not return a new array."
      },
      {
        "type": "text",
        "content": "map() executes a callback and returns a new array containing the transformed values."
      },
      {
        "type": "text",
        "content": "Use forEach() for side effects and map() when you need transformed data."
      }
    ]
  },
  {
    "id": 13,
    "question": "What is the difference between slice() and splice()?",
    "answer": [
      {
        "type": "text",
        "content": "slice() returns a portion of an array without modifying the original array."
      },
      {
        "type": "text",
        "content": "splice() adds, removes, or replaces elements and modifies the original array."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const arr = [1, 2, 3, 4];\narr.slice(1, 3);  // [2, 3]\narr.splice(1, 2); // removes [2, 3]"
      }
    ]
  },
  {
    "id": 14,
    "question": "What is the difference between shallow copy and deep copy?",
    "answer": [
      {
        "type": "text",
        "content": "A shallow copy creates a new outer object but keeps references to nested objects."
      },
      {
        "type": "text",
        "content": "A deep copy creates independent copies of nested objects as well."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const original = { user: { name: \"Divya\" } };\nconst shallow = { ...original };\nshallow.user.name = \"Rahul\";\nconsole.log(original.user.name); // Rahul"
      }
    ]
  },
  {
    "id": 15,
    "question": "What is the difference between spread and rest operators?",
    "answer": [
      {
        "type": "text",
        "content": "Both use the ... syntax, but their purpose is different."
      },
      {
        "type": "text",
        "content": "Spread expands an iterable or object into individual elements or properties."
      },
      {
        "type": "text",
        "content": "Rest collects multiple values into a single array or object."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const arr = [1, 2];\nconst copy = [...arr];\n\nfunction sum(...numbers) {\n  return numbers.reduce((a, b) => a + b, 0);\n}"
      }
    ]
  },
  {
    "id": 16,
    "question": "What is destructuring in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Destructuring allows us to extract values from arrays or properties from objects into separate variables."
      },
      {
        "type": "text",
        "content": "It makes code shorter and easier to read."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const user = { name: \"Divya\", age: 25 };\nconst { name, age } = user;\n\nconst numbers = [10, 20];\nconst [first, second] = numbers;"
      }
    ]
  },
  {
    "id": 17,
    "question": "What are Promises in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "A Promise represents the eventual result of an asynchronous operation."
      },
      {
        "type": "text",
        "content": "It has three states: pending, fulfilled, and rejected."
      },
      {
        "type": "text",
        "content": "We handle successful results using then() and errors using catch()."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "fetch('/api/users')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.log(err));"
      }
    ]
  },
  {
    "id": 18,
    "question": "What is the difference between Promise.all(), Promise.allSettled(), and Promise.race()?",
    "answer": [
      {
        "type": "text",
        "content": "Promise.all() resolves when all promises fulfill and rejects as soon as one rejects."
      },
      {
        "type": "text",
        "content": "Promise.allSettled() waits for every promise to settle, whether fulfilled or rejected."
      },
      {
        "type": "text",
        "content": "Promise.race() settles with the result of the first promise that settles."
      },
      {
        "type": "text",
        "content": "Promise.any() fulfills with the first fulfilled promise and rejects if all promises reject."
      }
    ]
  },
  {
    "id": 19,
    "question": "What is async/await in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "async/await is a cleaner way to write asynchronous code using Promises."
      },
      {
        "type": "text",
        "content": "An async function always returns a Promise."
      },
      {
        "type": "text",
        "content": "await pauses execution inside the async function until the Promise settles, without blocking the JavaScript thread."
      },
      {
        "type": "text",
        "content": "We commonly use try/catch to handle errors."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "async function getUsers() {\n  try {\n    const response = await fetch('/api/users');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.log(error);\n  }\n}"
      }
    ]
  },
  {
    "id": 20,
    "question": "What is the difference between synchronous and asynchronous JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Synchronous code executes one operation at a time and waits for each operation to finish."
      },
      {
        "type": "text",
        "content": "Asynchronous code allows operations like API calls and timers to complete without blocking the main JavaScript execution."
      },
      {
        "type": "text",
        "content": "Example: fetch() is asynchronous, while a normal variable assignment is synchronous."
      }
    ]
  },
  {
    "id": 21,
    "question": "What is debouncing in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Debouncing delays function execution until a specified time has passed without another call."
      },
      {
        "type": "text",
        "content": "If the function is called again before the delay ends, the previous timer is reset."
      },
      {
        "type": "text",
        "content": "It is commonly used in search inputs to avoid making API calls on every keystroke."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}"
      }
    ]
  },
  {
    "id": 22,
    "question": "What is throttling in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Throttling limits how frequently a function can execute within a specific time interval."
      },
      {
        "type": "text",
        "content": "Even if the event occurs many times, the function executes at most once per interval."
      },
      {
        "type": "text",
        "content": "It is useful for scroll, resize, and mouse movement events."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "function throttle(fn, delay) {\n  let lastCall = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastCall >= delay) {\n      lastCall = now;\n      fn(...args);\n    }\n  };\n}"
      }
    ]
  },
  {
    "id": 23,
    "question": "What is event delegation in JavaScript?",
    "answer": [
      {
        "type": "text",
        "content": "Event delegation means attaching one event listener to a parent element instead of adding listeners to every child."
      },
      {
        "type": "text",
        "content": "It works because events like click bubble from child elements to their ancestors."
      },
      {
        "type": "text",
        "content": "We can use event.target to identify which child triggered the event."
      },
      {
        "type": "text",
        "content": "It is useful for dynamically created elements and reducing event listeners."
      }
    ]
  },
  {
    "id": 24,
    "question": "What is event bubbling and event capturing?",
    "answer": [
      {
        "type": "text",
        "content": "Event capturing is when an event travels from the document down to the target element."
      },
      {
        "type": "text",
        "content": "Event bubbling is when an event travels from the target element back up through its ancestors."
      },
      {
        "type": "text",
        "content": "By default, most event listeners use the bubbling phase."
      },
      {
        "type": "text",
        "content": "We can enable capturing using addEventListener('click', handler, true)."
      }
    ]
  },
  {
    "id": 25,
    "question": "What is the difference between localStorage, sessionStorage, and cookies?",
    "answer": [
      {
        "type": "text",
        "content": "localStorage stores data without an automatic expiration and keeps it across browser sessions."
      },
      {
        "type": "text",
        "content": "sessionStorage stores data for the current browser tab session."
      },
      {
        "type": "text",
        "content": "Cookies can have expiration dates and are automatically sent with matching HTTP requests."
      },
      {
        "type": "text",
        "content": "localStorage and sessionStorage store string values, so objects need JSON.stringify() and JSON.parse()."
      }
    ]
  },
  {
    "id": 26,
    "question": "What are prototypes and prototypal inheritance?",
    "answer": [
      {
        "type": "text",
        "content": "Every JavaScript object has an internal prototype link to another object or null."
      },
      {
        "type": "text",
        "content": "When we access a property that does not exist on an object, JavaScript searches its prototype chain."
      },
      {
        "type": "text",
        "content": "This allows objects to share properties and methods through inheritance."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const user = {\n  greet() {\n    return \"Hello\";\n  }\n};\n\nconst admin = Object.create(user);\nconsole.log(admin.greet()); // Hello"
      }
    ]
  },
  {
    "id": 27,
    "question": "What is the difference between primitive and reference data types?",
    "answer": [
      {
        "type": "text",
        "content": "Primitive types include string, number, boolean, undefined, null, bigint, and symbol."
      },
      {
        "type": "text",
        "content": "Primitive values are copied by value."
      },
      {
        "type": "text",
        "content": "Objects, arrays, and functions are reference types. Assigning them copies the reference, not the object itself."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const a = { name: \"Divya\" };\nconst b = a;\nb.name = \"Rahul\";\nconsole.log(a.name); // Rahul"
      }
    ]
  },
  {
    "id": 28,
    "question": "What is the difference between Set and Map?",
    "answer": [
      {
        "type": "text",
        "content": "Set stores unique values and automatically removes duplicates."
      },
      {
        "type": "text",
        "content": "Map stores key-value pairs, where keys can be of any data type."
      },
      {
        "type": "text",
        "content": "Set is useful for removing duplicate values, while Map is useful for storing and accessing data using keys."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const unique = new Set([1, 2, 2, 3]);\nconst userMap = new Map();\nuserMap.set(\"name\", \"Divya\");"
      }
    ]
  },
  {
    "id": 29,
    "question": "What is optional chaining and nullish coalescing?",
    "answer": [
      {
        "type": "text",
        "content": "Optional chaining (?.) safely accesses nested properties without throwing an error when an intermediate value is null or undefined."
      },
      {
        "type": "text",
        "content": "Nullish coalescing (??) provides a default value only when the left side is null or undefined."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const user = { profile: null };\nconsole.log(user.profile?.name); // undefined\nconsole.log(user.age ?? 25); // 25"
      }
    ]
  },
  {
    "id": 30,
    "question": "What is the difference between JSON.stringify() and JSON.parse()?",
    "answer": [
      {
        "type": "text",
        "content": "JSON.stringify() converts a JavaScript value into a JSON string."
      },
      {
        "type": "text",
        "content": "JSON.parse() converts a valid JSON string back into a JavaScript value."
      },
      {
        "type": "text",
        "content": "They are commonly used when storing objects in localStorage or exchanging data with APIs."
      },
      {
        "type": "text",
        "content": "Example:"
      },
      {
        "type": "code",
        "content": "const user = { name: \"Divya\" };\nconst str = JSON.stringify(user);\nconst obj = JSON.parse(str);"
      }
    ]
  }
];

export default questions;
