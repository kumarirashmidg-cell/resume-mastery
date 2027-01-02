const questions = [
  {
    "id": 1,
    "question": "Karnataka Tourism Overview",
    "answer": [
      {
        "type": "text",
        "content": "I worked on the Karnataka Tourism website. It is a tourism portal where users can explore different tourist places, historical locations, attractions, events and travel experiences in Karnataka."
      },
      {
        "type": "text",
        "content": "My main responsibility was building reusable UI components and dynamic pages. For example, instead of creating separate pages for every tourist destination, I implemented URL-driven dynamic pages, where the page content was fetched based on the URL slug."
      },
      {
        "type": "text",
        "content": "I integrated GraphQL APIs to fetch the required data, such as destination details, images, descriptions and other content. I also worked on responsive layouts, navigation, reusable components and cross-browser compatibility, In initial phase of development,  I developed the frontend from scratch using Next.js, React.js, TypeScript and GraphQL."
      },
      {
        "type": "text",
        "content": "Overall, my responsibility was to build a responsive, reusable and dynamic tourism website that could support different types of tourism content."
      }
    ]
  },
  {
    "id": 2,
    "question": "Why did you use GraphQL instead of REST API?",
    "answer": [
      {
        "type": "text",
        "content": "We used GraphQL because the website had multiple content-driven pages, and different pages required different combinations of data."
      },
      {
        "type": "text",
        "content": "For example, a destination page needed its name, description, images and attractions, whereas the homepage needed featured destinations, events and announcements."
      },
      {
        "type": "text",
        "content": "With GraphQL, we could request only the fields required by a particular page instead of receiving a fixed response containing unnecessary data."
      },
      {
        "type": "text",
        "content": "It also provided a single endpoint for different types of queries, which made frontend API integration more flexible."
      }
    ]
  },
  {
    "id": 3,
    "question": "Why did you choose Next.js instead of React.js?",
    "answer": [
      {
        "type": "text",
        "content": "senior developer were chosen Next.js because Karnataka Tourism was a content-based website where SEO and page loading performance were important."
      },
      {
        "type": "text",
        "content": "React.js is a library mainly used for building user interfaces, whereas Next.js is a framework built on top of React that provides additional features."
      },
      {
        "type": "text",
        "content": "With Next.js, we got features like server-side rendering, static site generation, file-based routing and built-in image optimization."
      },
      {
        "type": "text",
        "content": "Since the website had multiple destination pages, blogs and travel-related content, Next.js helped us manage dynamic routing and SEO more effectively."
      },
      {
        "type": "text",
        "content": "We have also used React components and hooks within Next.js."
      }
    ]
  },
  {
    "id": 4,
    "question": "How did you implement dynamic routing?",
    "answer": [
      {
        "type": "text",
        "content": "We used Next.js dynamic routing to handle pages where the layout remained the same but the content was different."
      },
      {
        "type": "text",
        "content": "For example, different destination pages like Coorg, Hampi and Mysuru followed a similar layout."
      },
      {
        "type": "text",
        "content": "Instead of creating separate components for every destination, we used a dynamic route parameter."
      },
      {
        "type": "text",
        "content": "We extracted the slug from the URL and passed it to the GraphQL query to fetch the corresponding destination details."
      },
      {
        "type": "text",
        "content": "Based on the response, we displayed the appropriate title, description, images and other information."
      },
      {
        "type": "text",
        "content": "/destinations/coorg - /destinations/hampi - /destinations/mysuru"
      },
      {
        "type": "text",
        "content": "Benifit is like -  We don't need to create separate pages for every destination. We can reuse the same component and display different content based on the URL."
      }
    ]
  },
  {
    "id": 5,
    "question": "How did you integrate GraphQL with Next.js?",
    "answer": [
      {
        "type": "text",
        "content": "We integrated GraphQL APIs to fetch dynamic content from the backend."
      },
      {
        "type": "text",
        "content": "We defined queries based on the data required by different pages."
      },
      {
        "type": "text",
        "content": "For example, on a destination details page, we needed information like destination name, description, images and attractions."
      },
      {
        "type": "text",
        "content": "We passed the destination slug as a query variable to fetch the relevant data."
      },
      {
        "type": "text",
        "content": "After receiving the response, we mapped the data into reusable React components and displayed it on the UI."
      }
    ]
  },
  {
    "id": 6,
    "question": "How did you optimize the website's performance?",
    "answer": [
      {
        "type": "text",
        "content": "While working on the Karnataka Tourism website, I focused on improving page loading time and reducing unnecessary resource usage."
      },
      {
        "type": "text",
        "content": "We used the Next.js Image component to optimize images, specify proper dimensions and load images efficiently."
      },
      {
        "type": "text",
        "content": "We used lazy loading for images and components that were not immediately visible on the screen."
      },
      {
        "type": "text",
        "content": "We avoided unnecessary API calls by reusing already fetched data across components instead of requesting the same data multiple times."
      },
      {
        "type": "text",
        "content": "Since we were using GraphQL, we fetched only the required fields instead of unnecessary data."
      },
      {
        "type": "text",
        "content": "We also used reusable components and optimized the rendering to avoid unnecessary re-renders."
      },
      {
        "type": "text",
        "content": "Overall, these optimizations helped improve the website's loading performance and user experience."
      }
    ]
  },
  {
    "id": 7,
    "question": "How did you handle SSR, SSG and ISR in Next.js in Karnataka tourism?",
    "answer": [
      {
        "type": "text",
        "content": "In Next.js, we have different rendering strategies like SSR, SSG and ISR. We had choose them based on how frequently the page data changes."
      },
      {
        "type": "text",
        "content": "SSR: The page is generated on the server for every request. I would use it when we need the latest data on every page visit."
      },
      {
        "type": "text",
        "content": "SSG: The page is generated at build time. It is useful for pages where content doesn't change frequently, like destination details."
      },
      {
        "type": "text",
        "content": "ISR: It works like static generation, but allows the page to update after a specific time without rebuilding the entire website."
      },
      {
        "type": "text",
        "content": "For a tourism website like Karnataka Tourism, I were use SSG or ISR for pages like destinations, attractions and travel guides because their content doesn't change frequently."
      },
      {
        "type": "text",
        "content": "For frequently changing information, like events or announcements, we were use SSR because the latest data is required on every request."
      },
      {
        "type": "text",
        "content": "So, the rendering strategy depends on the type of content and how frequently it changes."
      }
    ]
  },
  {
    "id": 8,
    "question": "How did you handle SEO in Next.js?",
    "answer": [
      {
        "type": "text",
        "content": "Since it was a tourism website, SEO was important because we wanted destination and travel-related pages to be easily discoverable on Google."
      },
      {
        "type": "text",
        "content": "We used Next.js metadata to manage page titles and descriptions."
      },
      {
        "type": "text",
        "content": "We added proper headings and alt text to images."
      },
      {
        "type": "text",
        "content": "We used server-side rendering or static generation where appropriate so that page content was available in the initial HTML."
      }
    ]
  },
  {
    "id": 9,
    "question": "What is GraphQL?",
    "answer": [
      {
        "type": "text",
        "content": "GraphQL is a query language for APIs. It allows the frontend to request only the data it needs from the backend."
      },
      {
        "type": "text",
        "content": "For example, on a destination page, if I need the destination name, description and images, I can request all these fields in a single query."
      },
      {
        "type": "text",
        "content": "This helps avoid unnecessary data fetching and gives more flexibility to the frontend."
      }
    ]
  },
  {
    "id": 10,
    "question": "What are Queries and Mutations in GraphQL?",
    "answer": [
      {
        "type": "text",
        "content": "Queries are used to fetch data from the backend, whereas mutations are used to create, update or delete data."
      },
      {
        "type": "text",
        "content": "For example, fetching destination details is a query, and updating destination information from an admin panel is a mutation."
      }
    ]
  },
  {
    "id": 11,
    "question": "What is a GraphQL Schema?",
    "answer": [
      {
        "type": "text",
        "content": "A GraphQL schema defines the structure of the API. It specifies what data is available, what fields are included in each data type, and which queries and mutations are supported."
      },
      {
        "type": "text",
        "content": "For example, a Destination type can define fields like ID, name, description and image. It acts as a contract between the frontend and backend."
      }
    ]
  }
];

export default questions;
