const questions = [
  {
    "id": 1,
    "question": "Relational Model",
    "answer": [
      "Data is organized into tables of rows and columns with defined relationships.",
      "Constraints and keys help maintain valid, consistent data."
    ]
  },
  {
    "id": 2,
    "question": "Primary Key",
    "answer": [
      "A primary key uniquely identifies each row and cannot be null.",
      "Choose stable keys and avoid unnecessarily wide composite keys."
    ]
  },
  {
    "id": 3,
    "question": "Foreign Key",
    "answer": [
      "A foreign key enforces a relationship to a referenced key.",
      "It can prevent orphaned records; deletion behavior should match domain rules."
    ]
  },
  {
    "id": 4,
    "question": "Normalization",
    "answer": [
      "Normalization reduces duplicated facts and update anomalies.",
      "Denormalize selectively when measured read patterns justify the consistency trade-off."
    ]
  },
  {
    "id": 5,
    "question": "INNER and OUTER JOIN",
    "answer": [
      "INNER JOIN returns matching rows; LEFT JOIN keeps every left row with nulls for missing matches.",
      "Join predicates should reflect the intended relationship to avoid duplicate rows."
    ]
  },
  {
    "id": 6,
    "question": "Index",
    "answer": [
      "An index can speed up filtering, joining, and sorting by indexed columns.",
      "It costs storage and write work, so index real query patterns rather than every column."
    ]
  },
  {
    "id": 7,
    "question": "Composite Index",
    "answer": [
      "A composite index covers multiple columns in a defined order.",
      "Column order matters; leading columns commonly determine which filters can use the index."
    ]
  },
  {
    "id": 8,
    "question": "Covering Index",
    "answer": [
      "A covering index contains all columns needed by a query.",
      "It can avoid extra table lookups but increases index size and write cost."
    ]
  },
  {
    "id": 9,
    "question": "Query Plan",
    "answer": [
      "A query plan shows how the database intends to access and combine data.",
      "Use EXPLAIN or the engine's analyzer to find scans, poor estimates, and expensive joins."
    ]
  },
  {
    "id": 10,
    "question": "ACID",
    "answer": [
      "Atomicity, consistency, isolation, and durability describe transaction guarantees.",
      "Actual behavior depends on the database engine and its configured isolation level."
    ]
  },
  {
    "id": 11,
    "question": "Isolation Levels",
    "answer": [
      "Isolation levels trade concurrency against visibility of concurrent changes.",
      "Know the selected engine's behavior rather than assuming identical names mean identical semantics."
    ]
  },
  {
    "id": 12,
    "question": "Dirty and Phantom Reads",
    "answer": [
      "A dirty read observes uncommitted data; a phantom read sees new matching rows across repeated queries.",
      "Isolation level and locking/MVCC strategy determine which anomalies are possible."
    ]
  },
  {
    "id": 13,
    "question": "Deadlocks",
    "answer": [
      "A deadlock occurs when transactions wait on each other's locks in a cycle.",
      "Keep transactions short, access resources consistently, and retry transactions chosen as victims."
    ]
  },
  {
    "id": 14,
    "question": "GROUP BY and HAVING",
    "answer": [
      "GROUP BY forms groups for aggregate calculations.",
      "WHERE filters input rows before grouping; HAVING filters groups after aggregation."
    ]
  },
  {
    "id": 15,
    "question": "Window Functions",
    "answer": [
      "Window functions calculate across related rows without collapsing them into one row per group.",
      "PARTITION BY defines groups and ORDER BY defines row order within each window."
    ]
  },
  {
    "id": 16,
    "question": "Common Table Expressions",
    "answer": [
      "A CTE names a subquery for a single statement and can improve readability.",
      "Recursive CTEs can process hierarchical or sequential data when supported."
    ]
  },
  {
    "id": 17,
    "question": "Subquery and JOIN",
    "answer": [
      "A subquery expresses a nested result; a join combines related rows.",
      "The optimizer may transform either form, so compare plans and preserve clear semantics."
    ]
  },
  {
    "id": 18,
    "question": "EXISTS and IN",
    "answer": [
      "EXISTS checks whether a correlated result contains any row.",
      "IN compares against a set; account for null semantics and use plans for large inputs."
    ]
  },
  {
    "id": 19,
    "question": "NULL Semantics",
    "answer": [
      "NULL represents an unknown or missing value and does not compare equal with =.",
      "Use IS NULL and understand three-valued logic in filters and joins."
    ]
  },
  {
    "id": 20,
    "question": "UNION and UNION ALL",
    "answer": [
      "UNION combines compatible result sets and removes duplicates.",
      "UNION ALL keeps duplicates and is generally cheaper when deduplication is unnecessary."
    ]
  },
  {
    "id": 21,
    "question": "Pagination",
    "answer": [
      "Offset pagination is simple but can become expensive and unstable on changing data.",
      "Keyset pagination uses a stable ordered cursor for efficient deep traversal."
    ]
  },
  {
    "id": 22,
    "question": "Constraints",
    "answer": [
      "NOT NULL, UNIQUE, CHECK, and foreign-key constraints enforce data rules in the database.",
      "Database constraints protect integrity across all application writers."
    ]
  },
  {
    "id": 23,
    "question": "Views",
    "answer": [
      "A view stores a query definition and presents it as a virtual table.",
      "A materialized view stores results and requires refresh or maintenance."
    ]
  },
  {
    "id": 24,
    "question": "Upsert",
    "answer": [
      "An upsert inserts a row or updates it when a defined uniqueness conflict occurs.",
      "Use the database's atomic conflict handling instead of a race-prone read-then-write sequence."
    ]
  },
  {
    "id": 25,
    "question": "DELETE, TRUNCATE, DROP",
    "answer": [
      "DELETE removes selected rows; TRUNCATE removes all rows using engine-specific semantics.",
      "DROP removes the object itself; transaction and identity behavior varies by database."
    ]
  },
  {
    "id": 26,
    "question": "Schema Migrations",
    "answer": [
      "Migrations version and apply database schema changes in a known order.",
      "Plan compatibility for rolling deploys and use backups or rollback strategies for risky changes."
    ]
  },
  {
    "id": 27,
    "question": "Optimistic Locking",
    "answer": [
      "Optimistic locking detects concurrent updates using a version or timestamp column.",
      "Reject or retry when the version changed since the row was read."
    ]
  },
  {
    "id": 28,
    "question": "Index Selectivity",
    "answer": [
      "Selectivity describes how effectively a column narrows the matching rows.",
      "Low-cardinality indexes may be less useful alone; verify actual plans and workload."
    ]
  },
  {
    "id": 29,
    "question": "Query Tuning",
    "answer": [
      "Reduce unnecessary rows and columns, use appropriate indexes, and avoid repeated round trips.",
      "Measure with representative data and execution plans before and after changes."
    ]
  },
  {
    "id": 30,
    "question": "Partitioning",
    "answer": [
      "Partitioning splits a large table into manageable pieces by a chosen key.",
      "It helps only when queries align with partition pruning and operational needs justify it."
    ]
  }
];

export default questions;
