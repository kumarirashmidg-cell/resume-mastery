const questions = [
  {
    "id": 1,
    "question": "Tell me about yourself.",
    "answer": [
      "Hi, I'm a Full Stack Developer with around 3 years of experience in web development.",
      "I completed my B.Tech from NIT Patna in 2021.",
      "My primary skills are React.js, JavaScript, TypeScript, Next.js, Node.js, Express.js, MongoDB, and MySQL.",
      "In my previous experience, I worked on projects where I handled frontend development, API integration, backend development, and database operations.",
      "I've also worked on improving application performance, building reusable components, and developing user-friendly interfaces.",
      "Currently, I'm looking for a good opportunity where I can use my skills, take more responsibilities, and grow as a developer."
    ]
  },
  {
    "id": 2,
    "question": "Explain your current and previous work experience.",
    "answer": [
      "I have around 3 years of experience in software development.",
      "I previously worked at Ipsator, where I spent around 2.5 years working mainly on frontend development.",
      "My primary project was IRCTC eCatering, where I developed features using React.js, JavaScript, TypeScript, and Next.js.",
      "I also worked on API integration, state management, performance optimization, and reusable components.",
      "Apart from frontend, I have experience with Node.js, Express.js, MongoDB, and relational databases.",
      "I also worked on an e-learning platform called EchoMind, where I handled both frontend and backend development."
    ]
  },
  {
    "id": 3,
    "question": "Why are you looking for a job change?",
    "answer": [
      "I'm looking for a new opportunity because I want to grow professionally and explore more challenging projects.",
      "In my previous experience, I gained good knowledge of frontend and backend development.",
      "Now, I want to work on applications where I can take more ownership and contribute to the complete development process.",
      "I'm also looking for an environment where I can improve my technical skills and grow with the team."
    ]
  },
  {
    "id": 4,
    "question": "Why should we hire you?",
    "answer": [
      "I have around 3 years of practical experience in web development.",
      "I'm comfortable working on both frontend and backend technologies.",
      "I have experience developing real-world applications, integrating APIs, handling databases, and fixing application issues.",
      "I can understand requirements, break them into smaller tasks, and work independently.",
      "I also focus on writing reusable code and improving application performance.",
      "I believe I can contribute to your team and start adding value from the beginning."
    ]
  },
  {
    "id": 5,
    "question": "Tell me about your most recent project.",
    "answer": [
      "My recent project was an e-learning platform called EchoMind.",
      "It was designed for higher education institutions to manage academic activities and interactions between faculty, advisors, coordinators, and participants.",
      "I worked on both frontend and backend development.",
      "On the frontend, I used React.js and TypeScript to build reusable components and dynamic features.",
      "On the backend, I worked with Node.js, REST APIs, and relational databases.",
      "One interesting feature I implemented was calendar scheduling with Google Calendar integration and real-time updates using WebSockets."
    ]
  },
  {
    "id": 6,
    "question": "What are your strengths?",
    "answer": [
      "My biggest strength is problem-solving.",
      "I like understanding the actual problem before jumping into the solution.",
      "I'm comfortable learning new technologies and adapting to different requirements.",
      "I also take ownership of my tasks and try to complete them within the given timeline.",
      "Another strength is that I can work on both frontend and backend development."
    ]
  },
  {
    "id": 7,
    "question": "What is your weakness?",
    "answer": [
      "Sometimes I spend extra time trying to make a solution better, even when a simpler solution would be enough.",
      "I'm working on improving this by prioritizing tasks based on business requirements and deadlines.",
      "I'm learning to balance code quality with delivery time."
    ]
  },
  {
    "id": 8,
    "question": "Why do you want to join our company?",
    "answer": [
      "I'm interested in joining your company because the role matches my experience and technical skills.",
      "I believe this opportunity will allow me to work on meaningful projects and learn from experienced developers.",
      "I'm also looking for a place where I can take responsibility, contribute to the team, and grow professionally.",
      "I would be happy to bring my experience and contribute to the company's goals."
    ]
  },
  {
    "id": 9,
    "question": "What is your expected CTC?",
    "answer": [
      "I'm open to discussing the compensation based on the role, responsibilities, and company standards.",
      "My priority is finding a good opportunity where I can contribute and grow.",
      "I would appreciate a fair offer based on my experience and skills."
    ]
  },
  {
    "id": 10,
    "question": "Are you available to join immediately?",
    "answer": [
      "Yes, I'm available to join immediately.",
      "I don't have any notice period requirements.",
      "If selected, I can complete the joining formalities and start as per the company's requirements."
    ]
  },
  {
    "id": 14,
    "question": "Are you comfortable working in a team?",
    "answer": [
      "Yes, absolutely.",
      "I enjoy working with a team because it gives us an opportunity to share ideas and learn from each other.",
      "In my previous projects, I collaborated with developers, backend teams, designers, and other stakeholders.",
      "I believe good communication and teamwork are important for delivering a successful project."
    ]
  },
  {
    "id": 15,
    "question": "How do you handle pressure and tight deadlines?",
    "answer": [
      "I try to stay calm and understand the priority of each task.",
      "First, I break the work into smaller tasks and identify what needs to be completed first.",
      "If I face any blocker, I communicate with the team instead of waiting until the last moment.",
      "My focus is to complete the important tasks on time without compromising the basic code quality."
    ]
  },
  {
    "id": 16,
    "question": "Where do you see yourself in the next 3–5 years?",
    "answer": [
      "In the next 3–5 years, I see myself as a strong full-stack developer with good technical and problem-solving skills.",
      "I want to gain more experience in system design, application architecture, and backend development.",
      "I would also like to take ownership of important features and eventually guide other developers.",
      "My goal is to grow technically and contribute more to the organization."
    ]
  },
  {
    "id": 17,
    "question": "What if you don't know a technology required for the project?",
    "answer": [
      "I'm comfortable learning new technologies whenever the project requires them.",
      "First, I try to understand the basic concepts and how that technology fits into the project.",
      "Then I explore its documentation and build small examples to understand it practically.",
      "I believe having strong fundamentals makes it easier to learn new tools and technologies."
    ]
  },
  {
    "id": 18,
    "question": "Are you comfortable working from the office?",
    "answer": [
      "I'm open to discussing the working arrangement based on the role and company requirements.",
      "I would also like to understand the team's working model and expectations before confirming the arrangement."
    ]
  },
  {
    "id": 19,
    "question": "Do you have any questions for us?",
    "answer": [
      "Yes, I have a few questions:",
      "Could you tell me more about the project and the technologies the team is currently using?",
      "What would be the main responsibilities for this position?",
      "What are the next steps in the interview process?"
    ]
  },
  {
    "id": 20,
    "question": "Do you have any other offers in hand?",
    "answer": [
      "Currently, I'm actively exploring opportunities and attending interviews.",
      "I'm looking for a role that matches my technical experience and long-term career goals.",
      "If I receive a suitable opportunity, I'll be happy to move forward with the process."
    ]
  }
];

export default questions;
