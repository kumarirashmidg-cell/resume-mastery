const questions = [
  {
    "id": 1,
    "question": "What is a document in MongoDB?",
    "answer": [
      "A document is a BSON record made of field-value pairs.",
      "Documents are stored in collections and can contain nested documents and arrays.",
      "This structure allows related data to be represented together."
    ]
  },
  {
    "id": 2,
    "question": "What is an index and when should you use one?",
    "answer": [
      "An index stores selected field values in a structure that can speed up matching and sorting.",
      "Indexes use storage and make writes more expensive.",
      "Create indexes for common query patterns and verify their use with query plans."
    ]
  },
  {
    "id": 3,
    "question": "What is the aggregation pipeline?",
    "answer": [
      "The aggregation pipeline transforms documents through an ordered sequence of stages.",
      "$match filters documents, $group combines them, and $sort orders the results."
    ]
  }
];

export default questions;
