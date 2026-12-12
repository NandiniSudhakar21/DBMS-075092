# Optional Dashboard / Chart Guide
This assignment is primarily about MongoDB basics and data preparation. These charts are optional supporting visuals, not a substitute for the required query evidence.
Use `loans_clean` as the base collection in MongoDB Charts:
1. Loan status: donut chart; category `status`, value count of documents.
2. Loans by genre: bar chart; use `$lookup` to books_clean, `$unwind`, group by `book.genre`, count.
3. Loans by member city: bar chart; use `$lookup` to members_clean, `$unwind`, group by `member.city`, count.
4. Monthly loans: column chart; group by `$dateToString` on `loan_date`.
