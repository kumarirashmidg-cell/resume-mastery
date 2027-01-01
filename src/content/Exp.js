const questions = [
  {
    "id": 1,
    "question": "What is horizontal scaling?",
    "answer": [
      "Horizontal scaling adds more machines or service instances to distribute work.",
      "It can increase capacity and resilience.",
      "It usually requires careful load balancing, coordination, and handling of shared state."
    ]
  },
  {
    "id": 2,
    "question": "What is a load balancer?",
    "answer": [
      "A load balancer distributes incoming requests across multiple servers.",
      "It can improve availability and resource utilization.",
      "Health checks can prevent unhealthy instances from receiving traffic."
    ]
  },
  {
    "id": 3,
    "question": "When would you use a cache?",
    "answer": [
      "Use a cache when frequently requested data is expensive to compute or fetch and can be reused.",
      "Plan cache expiration and invalidation.",
      "Consider consistency requirements and how the application handles a cache miss."
    ]
  }
];

export default questions;
