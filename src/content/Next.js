const questions = [
  {
    "id": 1,
    "question": "App Router",
    "answer": [
      "The App Router uses the app directory and nested route segments.",
      "It supports layouts, Server Components, streaming, and route-level loading/error UI."
    ]
  },
  {
    "id": 2,
    "question": "Pages and App Routers",
    "answer": [
      "The Pages Router uses pages and its data-fetching APIs; the App Router uses nested layouts and React Server Components.",
      "Choose one routing model per route and follow its conventions."
    ]
  },
  {
    "id": 3,
    "question": "Layouts",
    "answer": [
      "Layouts provide shared UI for a route segment and its descendants.",
      "Nested layouts preserve shared structure during navigation."
    ]
  },
  {
    "id": 4,
    "question": "Route Groups",
    "answer": [
      "Parenthesized folders organize routes without adding a URL segment.",
      "They help separate layouts or sections while keeping public paths unchanged."
    ]
  },
  {
    "id": 5,
    "question": "Dynamic Routes",
    "answer": [
      "Dynamic segments such as [id] match variable path values.",
      "Validate and authorize the segment before loading or mutating its resource."
    ]
  },
  {
    "id": 6,
    "question": "Server Components",
    "answer": [
      "Server Components render on the server and can access server-side resources.",
      "They reduce client JavaScript when interaction is not needed in that component."
    ]
  },
  {
    "id": 7,
    "question": "Client Components",
    "answer": [
      "Client Components support state, effects, and browser event handling.",
      "Use the client boundary only where interactivity is needed to limit shipped JavaScript."
    ]
  },
  {
    "id": 8,
    "question": "use client",
    "answer": [
      "The directive marks a client entry point and its imported component subtree.",
      "Keep secrets and server-only modules out of client code."
    ]
  },
  {
    "id": 9,
    "question": "Server Actions",
    "answer": [
      "Server Actions expose server-side functions for mutations through supported React/Next workflows.",
      "Validate input and authorize every action; the client is not a trusted caller."
    ]
  },
  {
    "id": 10,
    "question": "Route Handlers",
    "answer": [
      "Route Handlers implement HTTP methods in route.ts files in the App Router.",
      "They are useful for API endpoints and can set headers, status codes, and response bodies."
    ]
  },
  {
    "id": 11,
    "question": "Data Fetching",
    "answer": [
      "Server-side fetch can load data close to rendering and avoid exposing credentials.",
      "Choose caching and revalidation behavior deliberately for each data source."
    ]
  },
  {
    "id": 12,
    "question": "Fetch Caching",
    "answer": [
      "Next.js can cache server fetch results according to the framework's cache options.",
      "Do not assume user-specific data is safe to share through a cache."
    ]
  },
  {
    "id": 13,
    "question": "Revalidation",
    "answer": [
      "Time-based or on-demand revalidation refreshes cached content.",
      "Select invalidation tags or paths that match the data dependencies."
    ]
  },
  {
    "id": 14,
    "question": "SSR, SSG, ISR",
    "answer": [
      "SSR renders for a request; SSG pre-renders at build time; ISR refreshes static output after deployment.",
      "Pick based on freshness, personalization, and request cost."
    ]
  },
  {
    "id": 15,
    "question": "Static and Dynamic Rendering",
    "answer": [
      "Static rendering can reuse output across requests; dynamic rendering depends on request-time data.",
      "Request APIs and uncached data can change rendering behavior, so verify the route configuration."
    ]
  },
  {
    "id": 16,
    "question": "Hydration",
    "answer": [
      "Hydration attaches client behavior to server-rendered HTML.",
      "Keep initial server and client output deterministic to prevent mismatch warnings."
    ]
  },
  {
    "id": 17,
    "question": "Streaming",
    "answer": [
      "Streaming sends rendered segments as they become ready.",
      "It can improve time to useful content when paired with Suspense boundaries."
    ]
  },
  {
    "id": 18,
    "question": "Loading UI",
    "answer": [
      "A loading file or Suspense boundary can show fallback UI while a segment loads.",
      "Keep fallbacks stable and sized to reduce layout shift."
    ]
  },
  {
    "id": 19,
    "question": "Error UI",
    "answer": [
      "Error boundaries provide route-level fallback UI for rendering failures.",
      "Expose recovery actions while logging diagnostic details server-side."
    ]
  },
  {
    "id": 20,
    "question": "notFound and redirect",
    "answer": [
      "notFound terminates rendering with a not-found response for a segment.",
      "redirect changes navigation flow; validate authorization before redirecting protected routes."
    ]
  },
  {
    "id": 21,
    "question": "Metadata",
    "answer": [
      "Metadata APIs define page titles, descriptions, and social preview information.",
      "Generate route-specific metadata from validated data without leaking private content."
    ]
  },
  {
    "id": 22,
    "question": "Image Optimization",
    "answer": [
      "next/image can resize and optimize images and reduce layout shifts when dimensions are known.",
      "Use remote image configuration carefully and size assets for their rendered use."
    ]
  },
  {
    "id": 23,
    "question": "Font Optimization",
    "answer": [
      "Next font utilities can self-host and optimize fonts at build time.",
      "Load only needed families and weights to reduce render-blocking asset work."
    ]
  },
  {
    "id": 24,
    "question": "Middleware",
    "answer": [
      "Middleware runs before a request reaches a route and can rewrite, redirect, or set headers.",
      "Keep it fast and avoid treating it as the sole authorization boundary."
    ]
  },
  {
    "id": 25,
    "question": "Environment Variables",
    "answer": [
      "Server-only variables stay on the server; NEXT_PUBLIC variables are exposed to browser bundles.",
      "Never prefix secrets with NEXT_PUBLIC and validate configuration at startup."
    ]
  },
  {
    "id": 26,
    "question": "Cookies and Headers",
    "answer": [
      "Server-side APIs can read request cookies and headers where supported.",
      "Treat their values as untrusted input and avoid caching personalized responses publicly."
    ]
  },
  {
    "id": 27,
    "question": "Parallel Routes",
    "answer": [
      "Parallel routes render multiple named slots within one layout.",
      "They support coordinated dashboard or modal regions with independent route state."
    ]
  },
  {
    "id": 28,
    "question": "Intercepting Routes",
    "answer": [
      "Intercepting routes can render a route in the current layout context during navigation.",
      "They are useful for modal navigation while preserving a directly addressable full page."
    ]
  },
  {
    "id": 29,
    "question": "SEO",
    "answer": [
      "Use semantic HTML, route-specific metadata, canonical URLs, and crawlable content.",
      "Ensure important content is rendered in a way search crawlers can access."
    ]
  },
  {
    "id": 30,
    "question": "Deployment",
    "answer": [
      "Build and test with the same runtime and environment assumptions as production.",
      "Check image handling, cache behavior, serverless limits, and observability on the target platform."
    ]
  }
];

export default questions;
