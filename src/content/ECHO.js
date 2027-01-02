const questions = [
  {
    "id": 1,
    "question": "What is a document in MongoDB?",
    "answer": [
      {
        "type": "text",
        "content": "A document is a BSON record made of field-value pairs."
      },
      {
        "type": "text",
        "content": "Documents are stored in collections and can contain nested documents and arrays."
      },
      {
        "type": "text",
        "content": "This structure allows related data to be represented together."
      }
    ]
  },
  {
    "id": 2,
    "question": "What is an index and when should you use one?",
    "answer": [
      {
        "type": "text",
        "content": "An index stores selected field values in a structure that can speed up matching and sorting."
      },
      {
        "type": "text",
        "content": "Indexes use storage and make writes more expensive."
      },
      {
        "type": "text",
        "content": "Create indexes for common query patterns and verify their use with query plans."
      }
    ]
  },
  {
    "id": 3,
    "question": "What is the aggregation pipeline?",
    "answer": [
      {
        "type": "text",
        "content": "The aggregation pipeline transforms documents through an ordered sequence of stages."
      },
      {
        "type": "text",
        "content": "$match filters documents, $group combines them, and $sort orders the results."
      }
    ]
  }
];

export default questions;
