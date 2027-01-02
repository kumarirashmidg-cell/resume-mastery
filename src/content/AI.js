const questions = [
  {
    "id": 1,
    "question": "What is horizontal scaling?",
    "answer": [
      {
        "type": "text",
        "content": "Horizontal scaling adds more machines or service instances to distribute work."
      },
      {
        "type": "text",
        "content": "It can increase capacity and resilience."
      },
      {
        "type": "text",
        "content": "It usually requires careful load balancing, coordination, and handling of shared state."
      }
    ]
  },
  {
    "id": 2,
    "question": "What is a load balancer?",
    "answer": [
      {
        "type": "text",
        "content": "A load balancer distributes incoming requests across multiple servers."
      },
      {
        "type": "text",
        "content": "It can improve availability and resource utilization."
      },
      {
        "type": "text",
        "content": "Health checks can prevent unhealthy instances from receiving traffic."
      }
    ]
  },
  {
    "id": 3,
    "question": "When would you use a cache?",
    "answer": [
      {
        "type": "text",
        "content": "Use a cache when frequently requested data is expensive to compute or fetch and can be reused."
      },
      {
        "type": "text",
        "content": "Plan cache expiration and invalidation."
      },
      {
        "type": "text",
        "content": "Consider consistency requirements and how the application handles a cache miss."
      }
    ]
  }
];

export default questions;
