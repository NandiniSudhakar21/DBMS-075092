# Assignment 1 – Library Lending Management System

## Project overview
This project uses MongoDB to explore a small library lending database through three related collections: `members`, `books`, and `loans`. The work covers collection inspection, basic queries, aggregation, relationships using `$lookup`, and a duplicate/reference validation exercise.

## Database
- Database: `library_lending_db`
- Collections loaded by the student: `members`, `books`, `loans`
- Screenshot counts at initial inspection: 30 members, 25 books, 121 loans
- Cleaned collection created in Shell: `loans_clean` (120 documents)

## Project structure
- `data/raw/`: source JSON files for Members, Books and Loans
- `data/cleaned/`: cleaned working copies
- `queries/`: MongoDB Shell query scripts
- `documentation/`: data dictionary, data model and cleaning log
- `report/`: assignment report and query handbook
- `output/`: student-provided MongoDB Shell screenshots
- `dashboard/`: optional static charts supplied with the dataset package

## Key verified observations from submitted Shell screenshots
1. Initial collection counts: Members 30, Books 25, Loans 121.
2. `loans_clean` contains 120 documents after deduplicating by `loan_id`.
3. Duplicate check output identified `loan_id: 3001` with count 2 in the original loans collection.
4. Loan status summary displayed 30 Issued, 16 Overdue and 1 record with status ` returned ` in the visible result. Other statuses may also appear in the full result outside the captured viewport; do not infer a complete distribution from a cropped screenshot.
5. Fine summary: total ₹7,330; average ₹61.0833; maximum ₹810.
6. Loan 3015 references `member_id: 9999`, which did not match a member; its `book_id: 2001` matched “The Silent River”.

## How to use
Import the three raw JSON files into the matching collections, select `library_lending_db` in mongosh, and run the scripts in `queries/` as needed. The screenshots in `output/` document the student's actual Shell session.

## Dataset note
The records are an academic/synthetic dataset, not a live library's operational data.
