const questions = [
  {
    "id": 1,
    "question": "JSX",
    "answer": [
      {
        "type": "text",
        "content": "JSX is syntax transformed into React element creation calls."
      },
      {
        "type": "text",
        "content": "Expressions use braces; values are escaped by default, while raw HTML requires deliberate sanitization."
      }
    ]
  },
  {
    "id": 2,
    "question": "Virtual DOM",
    "answer": [
      {
        "type": "text",
        "content": "React elements describe the UI; they are not a second browser DOM."
      },
      {
        "type": "text",
        "content": "React compares rendered output and commits the necessary host updates."
      }
    ]
  },
  {
    "id": 3,
    "question": "Reconciliation",
    "answer": [
      {
        "type": "text",
        "content": "Reconciliation matches elements between renders to determine what changed."
      },
      {
        "type": "text",
        "content": "Element type, tree position, and keys influence whether state is preserved or reset."
      }
    ]
  },
  {
    "id": 4,
    "question": "Keys",
    "answer": [
      {
        "type": "text",
        "content": "Keys give sibling elements stable identity when lists change."
      },
      {
        "type": "text",
        "content": "Use stable data IDs rather than indexes for reorderable lists."
      }
    ]
  },
  {
    "id": 5,
    "question": "Props and State",
    "answer": [
      {
        "type": "text",
        "content": "Props are inputs from a parent; state is data managed by a component."
      },
      {
        "type": "text",
        "content": "Treat both as immutable and derive values instead of duplicating state unnecessarily."
      }
    ]
  },
  {
    "id": 6,
    "question": "State Updates",
    "answer": [
      {
        "type": "text",
        "content": "A state setter schedules a render; it does not change the current render's value."
      },
      {
        "type": "text",
        "content": "Use functional updates when the next value depends on the previous value."
      }
    ]
  },
  {
    "id": 7,
    "question": "Batching",
    "answer": [
      {
        "type": "text",
        "content": "React batches related state updates to reduce renders."
      },
      {
        "type": "text",
        "content": "Do not rely on a render happening between setters; use effects or explicit state transitions when needed."
      }
    ]
  },
  {
    "id": 8,
    "question": "useEffect",
    "answer": [
      {
        "type": "text",
        "content": "useEffect synchronizes a component with external systems after commit."
      },
      {
        "type": "text",
        "content": "It is not needed for values that can be calculated during rendering."
      }
    ]
  },
  {
    "id": 9,
    "question": "Effect Cleanup",
    "answer": [
      {
        "type": "text",
        "content": "An effect may return cleanup to unsubscribe, clear timers, or abort work."
      },
      {
        "type": "text",
        "content": "React runs cleanup before re-running the effect and when the component unmounts."
      }
    ]
  },
  {
    "id": 10,
    "question": "Effect Dependencies",
    "answer": [
      {
        "type": "text",
        "content": "Dependencies describe reactive values used by an effect."
      },
      {
        "type": "text",
        "content": "Keep the dependency list accurate; restructure code rather than suppressing needed dependencies."
      }
    ]
  },
  {
    "id": 11,
    "question": "useRef",
    "answer": [
      {
        "type": "text",
        "content": "useRef stores a mutable value that persists across renders without triggering a render."
      },
      {
        "type": "text",
        "content": "It also provides access to DOM nodes after they are committed."
      }
    ]
  },
  {
    "id": 12,
    "question": "useMemo",
    "answer": [
      {
        "type": "text",
        "content": "useMemo caches a calculated value until dependencies change."
      },
      {
        "type": "text",
        "content": "Use it for measured expensive calculations, not to make incorrect logic appear stable."
      }
    ]
  },
  {
    "id": 13,
    "question": "useCallback",
    "answer": [
      {
        "type": "text",
        "content": "useCallback caches a function identity until dependencies change."
      },
      {
        "type": "text",
        "content": "It is useful when stable identity prevents measured child renders or effect reruns."
      }
    ]
  },
  {
    "id": 14,
    "question": "React.memo",
    "answer": [
      {
        "type": "text",
        "content": "React.memo can skip rendering when props compare equal."
      },
      {
        "type": "text",
        "content": "It is an optimization, not a guarantee; new object and function props can defeat the comparison."
      }
    ]
  },
  {
    "id": 15,
    "question": "Context",
    "answer": [
      {
        "type": "text",
        "content": "Context shares a value with descendants without passing it through every level."
      },
      {
        "type": "text",
        "content": "Split frequently changing values when broad context updates cause unnecessary renders."
      }
    ]
  },
  {
    "id": 16,
    "question": "useReducer",
    "answer": [
      {
        "type": "text",
        "content": "useReducer centralizes state transitions in a reducer function."
      },
      {
        "type": "text",
        "content": "It is useful for related state changes or transitions that benefit from explicit actions."
      }
    ]
  },
  {
    "id": 17,
    "question": "Custom Hooks",
    "answer": [
      {
        "type": "text",
        "content": "Custom hooks share stateful logic between components."
      },
      {
        "type": "text",
        "content": "They call other hooks and must follow the Rules of Hooks; their state is not shared automatically."
      }
    ]
  },
  {
    "id": 18,
    "question": "Rules of Hooks",
    "answer": [
      {
        "type": "text",
        "content": "Call hooks at the top level of React components or custom hooks."
      },
      {
        "type": "text",
        "content": "Do not call them conditionally, in loops, or from ordinary functions."
      }
    ]
  },
  {
    "id": 19,
    "question": "Lifting State",
    "answer": [
      {
        "type": "text",
        "content": "Move state to the closest common owner when multiple components need the same source of truth."
      },
      {
        "type": "text",
        "content": "Pass values and event handlers down to coordinate child components."
      }
    ]
  },
  {
    "id": 20,
    "question": "Composition",
    "answer": [
      {
        "type": "text",
        "content": "Compose components by passing elements or components as props, often through children."
      },
      {
        "type": "text",
        "content": "Composition can share layout and behavior without deep inheritance or oversized components."
      }
    ]
  },
  {
    "id": 21,
    "question": "Rerenders",
    "answer": [
      {
        "type": "text",
        "content": "A component renders when its state, context, or relevant parent inputs change."
      },
      {
        "type": "text",
        "content": "Profile before optimizing; keep state near where it is used and avoid needless derived state."
      }
    ]
  },
  {
    "id": 22,
    "question": "Error Boundaries",
    "answer": [
      {
        "type": "text",
        "content": "Error boundaries catch rendering errors in descendant trees and show fallback UI."
      },
      {
        "type": "text",
        "content": "They do not catch event-handler errors or arbitrary asynchronous failures."
      }
    ]
  },
  {
    "id": 23,
    "question": "Suspense",
    "answer": [
      {
        "type": "text",
        "content": "Suspense displays a fallback while a supported child suspends."
      },
      {
        "type": "text",
        "content": "It can coordinate loading UI for lazy components and supported data frameworks."
      }
    ]
  },
  {
    "id": 24,
    "question": "Lazy Loading",
    "answer": [
      {
        "type": "text",
        "content": "React.lazy loads a component when it is first rendered."
      },
      {
        "type": "text",
        "content": "Wrap the lazy component in Suspense and split code along useful UI boundaries."
      }
    ]
  },
  {
    "id": 25,
    "question": "Portals",
    "answer": [
      {
        "type": "text",
        "content": "A portal renders children into a DOM node outside the parent DOM hierarchy."
      },
      {
        "type": "text",
        "content": "React context and event propagation still follow the React tree."
      }
    ]
  },
  {
    "id": 26,
    "question": "StrictMode",
    "answer": [
      {
        "type": "text",
        "content": "StrictMode enables development-only checks that reveal unsafe patterns."
      },
      {
        "type": "text",
        "content": "Some render and effect paths may run more than once in development to expose missing cleanup."
      }
    ]
  },
  {
    "id": 27,
    "question": "Controlled Inputs",
    "answer": [
      {
        "type": "text",
        "content": "A controlled input gets its current value from React state and updates through onChange."
      },
      {
        "type": "text",
        "content": "Keep the value type consistent and avoid switching between controlled and uncontrolled modes."
      }
    ]
  },
  {
    "id": 28,
    "question": "List Rendering",
    "answer": [
      {
        "type": "text",
        "content": "Render collections with map and provide stable keys for each sibling."
      },
      {
        "type": "text",
        "content": "Keep empty, loading, and error states explicit instead of relying on missing data."
      }
    ]
  },
  {
    "id": 29,
    "question": "useTransition",
    "answer": [
      {
        "type": "text",
        "content": "useTransition marks updates as non-urgent so urgent interactions can stay responsive."
      },
      {
        "type": "text",
        "content": "Use the pending state to communicate that a transition is still rendering."
      }
    ]
  },
  {
    "id": 30,
    "question": "Hydration",
    "answer": [
      {
        "type": "text",
        "content": "Hydration attaches React behavior to HTML rendered on the server."
      },
      {
        "type": "text",
        "content": "The initial client render must match server output; avoid browser-only values during that render."
      }
    ]
  }
];

export default questions;
