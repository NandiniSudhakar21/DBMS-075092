# Data Cleaning and Validation Log

## Source collections
The student's Shell screenshots show 30 documents in `members`, 25 in `books`, and 121 in `loans` at the initial count check.

## Duplicate loan identifier
A duplicate-check aggregation on the original `loans` collection returned `loan_id: 3001` with a count of 2. The submitted Shell screenshot shows a pipeline that sorts by `_id`, groups by `loan_id`, keeps the first document, replaces the root, and writes the result to `loans_clean`. The Shell then reports `db.loans_clean.countDocuments()` as 120. This indicates one duplicate record was removed from the 121-record source collection.

## Referential integrity check
The submitted validation output shows Loan ID 3015 with `member_id: 9999`. The `$lookup` result for `member` is an empty array, while the book lookup matches Book ID 2001, title “The Silent River”. This is recorded as a missing member reference. The record is retained in the evidence and is not silently removed.

## Fine summary shown in Shell
The screenshot reports total fine ₹7,330, average fine ₹61.083333..., and maximum fine ₹810 for the collection used in that aggregation.

## Data handling note
Raw data is retained unchanged. `loans_clean` is the working collection created by deduplicating on `loan_id`. The evidence does not establish that all other possible data-quality checks were completed, so no additional cleaning is claimed.
