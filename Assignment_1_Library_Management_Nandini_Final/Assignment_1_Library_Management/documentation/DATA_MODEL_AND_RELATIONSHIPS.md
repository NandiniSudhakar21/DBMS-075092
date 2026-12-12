# Data Model and Relationship Explanation

## Entities and identifiers
- Member — primary business identifier `member_id`.
- Book — primary business identifier `book_id`.
- Loan — primary business identifier `loan_id`; a transaction connecting one member and one book.

## Relationship table
| Relationship | Cardinality | Implementation |
|---|---|---|
| Member → Loan | One member can have many loans; each loan belongs to one member | `member_id` referenced in loan |
| Book → Loan | One book can appear in many loans over time; each loan refers to one book | `book_id` referenced in loan |

## Why reference rather than embed?
Members and books are shared entities. Embedding a full member or book record in every loan would duplicate names, cities and book metadata and create update anomalies. The loan stores only the identifiers; `$lookup` retrieves related details when needed. A loan is a separate transaction record and therefore remains its own document.

## Relationship diagram
```text
MEMBERS (member_id) 1 -------- many LOANS (loan_id, member_id, book_id) many -------- 1 BOOKS (book_id)
```

## Example documents
Member:
```json
{"member_id":1001,"member_name":"Member 01","city":"Delhi","membership_type":"Student","active":true}
```
Book:
```json
{"book_id":2001,"title":"The Silent River","author":"Asha Mehta","genre":"Fiction","copies_owned":4}
```
Loan:
```json
{"loan_id":3001,"member_id":1001,"book_id":2001,"loan_date":"2026-02-10T00:00:00.000Z","due_date":"2026-02-24T00:00:00.000Z","return_date":null,"status":"Overdue","fine_inr":0}
```
The examples are illustrative; use actual imported documents for screenshots.
