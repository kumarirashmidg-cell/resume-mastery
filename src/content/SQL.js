const questions = [
  {
    "id": 1,
    "question": "Relational Model",
    "answer": [
      {
        "type": "text",
        "content": "Data is organized into tables of rows and columns with defined relationships."
      },
      {
        "type": "text",
        "content": "Constraints and keys help maintain valid, consistent data."
      }
    ]
  },
  {
    "id": 2,
    "question": "Primary Key",
    "answer": [
      {
        "type": "text",
        "content": "A primary key uniquely identifies each row and cannot be null."
      },
      {
        "type": "text",
        "content": "Choose stable keys and avoid unnecessarily wide composite keys."
      }
    ]
  },
  {
    "id": 3,
    "question": "Foreign Key",
    "answer": [
      {
        "type": "text",
        "content": "A foreign key enforces a relationship to a referenced key."
      },
      {
        "type": "text",
        "content": "It can prevent orphaned records; deletion behavior should match domain rules."
      }
    ]
  },
  {
    "id": 4,
    "question": "Normalization",
    "answer": [
      {
        "type": "text",
        "content": "Normalization reduces duplicated facts and update anomalies."
      },
      {
        "type": "text",
        "content": "Denormalize selectively when measured read patterns justify the consistency trade-off."
      }
    ]
  },
  {
    "id": 5,
    "question": "INNER and OUTER JOIN",
    "answer": [
      {
        "type": "text",
        "content": "INNER JOIN returns matching rows; LEFT JOIN keeps every left row with nulls for missing matches."
      },
      {
        "type": "text",
        "content": "Join predicates should reflect the intended relationship to avoid duplicate rows."
      }
    ]
  },
  {
    "id": 6,
    "question": "Index",
    "answer": [
      {
        "type": "text",
        "content": "An index can speed up filtering, joining, and sorting by indexed columns."
      },
      {
        "type": "text",
        "content": "It costs storage and write work, so index real query patterns rather than every column."
      }
    ]
  },
  {
    "id": 7,
    "question": "Composite Index",
    "answer": [
      {
        "type": "text",
        "content": "A composite index covers multiple columns in a defined order."
      },
      {
        "type": "text",
        "content": "Column order matters; leading columns commonly determine which filters can use the index."
      }
    ]
  },
  {
    "id": 8,
    "question": "Covering Index",
    "answer": [
      {
        "type": "text",
        "content": "A covering index contains all columns needed by a query."
      },
      {
        "type": "text",
        "content": "It can avoid extra table lookups but increases index size and write cost."
      }
    ]
  },
  {
    "id": 9,
    "question": "Query Plan",
    "answer": [
      {
        "type": "text",
        "content": "A query plan shows how the database intends to access and combine data."
      },
      {
        "type": "text",
        "content": "Use EXPLAIN or the engine's analyzer to find scans, poor estimates, and expensive joins."
      }
    ]
  },
  {
    "id": 10,
    "question": "ACID",
    "answer": [
      {
        "type": "text",
        "content": "Atomicity, consistency, isolation, and durability describe transaction guarantees."
      },
      {
        "type": "text",
        "content": "Actual behavior depends on the database engine and its configured isolation level."
      }
    ]
  },
  {
    "id": 11,
    "question": "Isolation Levels",
    "answer": [
      {
        "type": "text",
        "content": "Isolation levels trade concurrency against visibility of concurrent changes."
      },
      {
        "type": "text",
        "content": "Know the selected engine's behavior rather than assuming identical names mean identical semantics."
      }
    ]
  },
  {
    "id": 12,
    "question": "Dirty and Phantom Reads",
    "answer": [
      {
        "type": "text",
        "content": "A dirty read observes uncommitted data; a phantom read sees new matching rows across repeated queries."
      },
      {
        "type": "text",
        "content": "Isolation level and locking/MVCC strategy determine which anomalies are possible."
      }
    ]
  },
  {
    "id": 13,
    "question": "Deadlocks",
    "answer": [
      {
        "type": "text",
        "content": "A deadlock occurs when transactions wait on each other's locks in a cycle."
      },
      {
        "type": "text",
        "content": "Keep transactions short, access resources consistently, and retry transactions chosen as victims."
      }
    ]
  },
  {
    "id": 14,
    "question": "GROUP BY and HAVING",
    "answer": [
      {
        "type": "text",
        "content": "GROUP BY forms groups for aggregate calculations."
      },
      {
        "type": "text",
        "content": "WHERE filters input rows before grouping; HAVING filters groups after aggregation."
      }
    ]
  },
  {
    "id": 15,
    "question": "Window Functions",
    "answer": [
      {
        "type": "text",
        "content": "Window functions calculate across related rows without collapsing them into one row per group."
      },
      {
        "type": "text",
        "content": "PARTITION BY defines groups and ORDER BY defines row order within each window."
      }
    ]
  },
  {
    "id": 16,
    "question": "Common Table Expressions",
    "answer": [
      {
        "type": "text",
        "content": "A CTE names a subquery for a single statement and can improve readability."
      },
      {
        "type": "text",
        "content": "Recursive CTEs can process hierarchical or sequential data when supported."
      }
    ]
  },
  {
    "id": 17,
    "question": "Subquery and JOIN",
    "answer": [
      {
        "type": "text",
        "content": "A subquery expresses a nested result; a join combines related rows."
      },
      {
        "type": "text",
        "content": "The optimizer may transform either form, so compare plans and preserve clear semantics."
      }
    ]
  },
  {
    "id": 18,
    "question": "EXISTS and IN",
    "answer": [
      {
        "type": "text",
        "content": "EXISTS checks whether a correlated result contains any row."
      },
      {
        "type": "text",
        "content": "IN compares against a set; account for null semantics and use plans for large inputs."
      }
    ]
  },
  {
    "id": 19,
    "question": "NULL Semantics",
    "answer": [
      {
        "type": "text",
        "content": "NULL represents an unknown or missing value and does not compare equal with =."
      },
      {
        "type": "text",
        "content": "Use IS NULL and understand three-valued logic in filters and joins."
      }
    ]
  },
  {
    "id": 20,
    "question": "UNION and UNION ALL",
    "answer": [
      {
        "type": "text",
        "content": "UNION combines compatible result sets and removes duplicates."
      },
      {
        "type": "text",
        "content": "UNION ALL keeps duplicates and is generally cheaper when deduplication is unnecessary."
      }
    ]
  },
  {
    "id": 21,
    "question": "Pagination",
    "answer": [
      {
        "type": "text",
        "content": "Offset pagination is simple but can become expensive and unstable on changing data."
      },
      {
        "type": "text",
        "content": "Keyset pagination uses a stable ordered cursor for efficient deep traversal."
      }
    ]
  },
  {
    "id": 22,
    "question": "Constraints",
    "answer": [
      {
        "type": "text",
        "content": "NOT NULL, UNIQUE, CHECK, and foreign-key constraints enforce data rules in the database."
      },
      {
        "type": "text",
        "content": "Database constraints protect integrity across all application writers."
      }
    ]
  },
  {
    "id": 23,
    "question": "Views",
    "answer": [
      {
        "type": "text",
        "content": "A view stores a query definition and presents it as a virtual table."
      },
      {
        "type": "text",
        "content": "A materialized view stores results and requires refresh or maintenance."
      }
    ]
  },
  {
    "id": 24,
    "question": "Upsert",
    "answer": [
      {
        "type": "text",
        "content": "An upsert inserts a row or updates it when a defined uniqueness conflict occurs."
      },
      {
        "type": "text",
        "content": "Use the database's atomic conflict handling instead of a race-prone read-then-write sequence."
      }
    ]
  },
  {
    "id": 25,
    "question": "DELETE, TRUNCATE, DROP",
    "answer": [
      {
        "type": "text",
        "content": "DELETE removes selected rows; TRUNCATE removes all rows using engine-specific semantics."
      },
      {
        "type": "text",
        "content": "DROP removes the object itself; transaction and identity behavior varies by database."
      }
    ]
  },
  {
    "id": 26,
    "question": "Schema Migrations",
    "answer": [
      {
        "type": "text",
        "content": "Migrations version and apply database schema changes in a known order."
      },
      {
        "type": "text",
        "content": "Plan compatibility for rolling deploys and use backups or rollback strategies for risky changes."
      }
    ]
  },
  {
    "id": 27,
    "question": "Optimistic Locking",
    "answer": [
      {
        "type": "text",
        "content": "Optimistic locking detects concurrent updates using a version or timestamp column."
      },
      {
        "type": "text",
        "content": "Reject or retry when the version changed since the row was read."
      }
    ]
  },
  {
    "id": 28,
    "question": "Index Selectivity",
    "answer": [
      {
        "type": "text",
        "content": "Selectivity describes how effectively a column narrows the matching rows."
      },
      {
        "type": "text",
        "content": "Low-cardinality indexes may be less useful alone; verify actual plans and workload."
      }
    ]
  },
  {
    "id": 29,
    "question": "Query Tuning",
    "answer": [
      {
        "type": "text",
        "content": "Reduce unnecessary rows and columns, use appropriate indexes, and avoid repeated round trips."
      },
      {
        "type": "text",
        "content": "Measure with representative data and execution plans before and after changes."
      }
    ]
  },
  {
    "id": 30,
    "question": "Partitioning",
    "answer": [
      {
        "type": "text",
        "content": "Partitioning splits a large table into manageable pieces by a chosen key."
      },
      {
        "type": "text",
        "content": "It helps only when queries align with partition pruning and operational needs justify it."
      }
    ]
  }
];

export default questions;
