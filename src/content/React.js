const questions = [
  {
    "id": 1,
    "question": "JSX",
    "answer": [
      "JSX is syntax transformed into React element creation calls.",
      "Expressions use braces; values are escaped by default, while raw HTML requires deliberate sanitization."
    ]
  },
  {
    "id": 2,
    "question": "Virtual DOM",
    "answer": [
      "React elements describe the UI; they are not a second browser DOM.",
      "React compares rendered output and commits the necessary host updates."
    ]
  },
  {
    "id": 3,
    "question": "Reconciliation",
    "answer": [
      "Reconciliation matches elements between renders to determine what changed.",
      "Element type, tree position, and keys influence whether state is preserved or reset."
    ]
  },
  {
    "id": 4,
    "question": "Keys",
    "answer": [
      "Keys give sibling elements stable identity when lists change.",
      "Use stable data IDs rather than indexes for reorderable lists."
    ]
  },
  {
    "id": 5,
    "question": "Props and State",
    "answer": [
      "Props are inputs from a parent; state is data managed by a component.",
      "Treat both as immutable and derive values instead of duplicating state unnecessarily."
    ]
  },
  {
    "id": 6,
    "question": "State Updates",
    "answer": [
      "A state setter schedules a render; it does not change the current render's value.",
      "Use functional updates when the next value depends on the previous value."
    ]
  },
  {
    "id": 7,
    "question": "Batching",
    "answer": [
      "React batches related state updates to reduce renders.",
      "Do not rely on a render happening between setters; use effects or explicit state transitions when needed."
    ]
  },
  {
    "id": 8,
    "question": "useEffect",
    "answer": [
      "useEffect synchronizes a component with external systems after commit.",
      "It is not needed for values that can be calculated during rendering."
    ]
  },
  {
    "id": 9,
    "question": "Effect Cleanup",
    "answer": [
      "An effect may return cleanup to unsubscribe, clear timers, or abort work.",
      "React runs cleanup before re-running the effect and when the component unmounts."
    ]
  },
  {
    "id": 10,
    "question": "Effect Dependencies",
    "answer": [
      "Dependencies describe reactive values used by an effect.",
      "Keep the dependency list accurate; restructure code rather than suppressing needed dependencies."
    ]
  },
  {
    "id": 11,
    "question": "useRef",
    "answer": [
      "useRef stores a mutable value that persists across renders without triggering a render.",
      "It also provides access to DOM nodes after they are committed."
    ]
  },
  {
    "id": 12,
    "question": "useMemo",
    "answer": [
      "useMemo caches a calculated value until dependencies change.",
      "Use it for measured expensive calculations, not to make incorrect logic appear stable."
    ]
  },
  {
    "id": 13,
    "question": "useCallback",
    "answer": [
      "useCallback caches a function identity until dependencies change.",
      "It is useful when stable identity prevents measured child renders or effect reruns."
    ]
  },
  {
    "id": 14,
    "question": "React.memo",
    "answer": [
      "React.memo can skip rendering when props compare equal.",
      "It is an optimization, not a guarantee; new object and function props can defeat the comparison."
    ]
  },
  {
    "id": 15,
    "question": "Context",
    "answer": [
      "Context shares a value with descendants without passing it through every level.",
      "Split frequently changing values when broad context updates cause unnecessary renders."
    ]
  },
  {
    "id": 16,
    "question": "useReducer",
    "answer": [
      "useReducer centralizes state transitions in a reducer function.",
      "It is useful for related state changes or transitions that benefit from explicit actions."
    ]
  },
  {
    "id": 17,
    "question": "Custom Hooks",
    "answer": [
      "Custom hooks share stateful logic between components.",
      "They call other hooks and must follow the Rules of Hooks; their state is not shared automatically."
    ]
  },
  {
    "id": 18,
    "question": "Rules of Hooks",
    "answer": [
      "Call hooks at the top level of React components or custom hooks.",
      "Do not call them conditionally, in loops, or from ordinary functions."
    ]
  },
  {
    "id": 19,
    "question": "Lifting State",
    "answer": [
      "Move state to the closest common owner when multiple components need the same source of truth.",
      "Pass values and event handlers down to coordinate child components."
    ]
  },
  {
    "id": 20,
    "question": "Composition",
    "answer": [
      "Compose components by passing elements or components as props, often through children.",
      "Composition can share layout and behavior without deep inheritance or oversized components."
    ]
  },
  {
    "id": 21,
    "question": "Rerenders",
    "answer": [
      "A component renders when its state, context, or relevant parent inputs change.",
      "Profile before optimizing; keep state near where it is used and avoid needless derived state."
    ]
  },
  {
    "id": 22,
    "question": "Error Boundaries",
    "answer": [
      "Error boundaries catch rendering errors in descendant trees and show fallback UI.",
      "They do not catch event-handler errors or arbitrary asynchronous failures."
    ]
  },
  {
    "id": 23,
    "question": "Suspense",
    "answer": [
      "Suspense displays a fallback while a supported child suspends.",
      "It can coordinate loading UI for lazy components and supported data frameworks."
    ]
  },
  {
    "id": 24,
    "question": "Lazy Loading",
    "answer": [
      "React.lazy loads a component when it is first rendered.",
      "Wrap the lazy component in Suspense and split code along useful UI boundaries."
    ]
  },
  {
    "id": 25,
    "question": "Portals",
    "answer": [
      "A portal renders children into a DOM node outside the parent DOM hierarchy.",
      "React context and event propagation still follow the React tree."
    ]
  },
  {
    "id": 26,
    "question": "StrictMode",
    "answer": [
      "StrictMode enables development-only checks that reveal unsafe patterns.",
      "Some render and effect paths may run more than once in development to expose missing cleanup."
    ]
  },
  {
    "id": 27,
    "question": "Controlled Inputs",
    "answer": [
      "A controlled input gets its current value from React state and updates through onChange.",
      "Keep the value type consistent and avoid switching between controlled and uncontrolled modes."
    ]
  },
  {
    "id": 28,
    "question": "List Rendering",
    "answer": [
      "Render collections with map and provide stable keys for each sibling.",
      "Keep empty, loading, and error states explicit instead of relying on missing data."
    ]
  },
  {
    "id": 29,
    "question": "useTransition",
    "answer": [
      "useTransition marks updates as non-urgent so urgent interactions can stay responsive.",
      "Use the pending state to communicate that a transition is still rendering."
    ]
  },
  {
    "id": 30,
    "question": "Hydration",
    "answer": [
      "Hydration attaches React behavior to HTML rendered on the server.",
      "The initial client render must match server output; avoid browser-only values during that render."
    ]
  }
];

export default questions;
