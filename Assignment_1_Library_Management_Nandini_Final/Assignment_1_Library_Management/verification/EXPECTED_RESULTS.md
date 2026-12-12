# Expected Counts and Results

- Raw collections: 30 members, 25 books, 121 loans.
- Clean collections: 30 members, 25 books, 118 loans.
- Loan status counts: {"Issued": 29, "Overdue": 16, "Returned": 73}.
- Total recorded fines: ₹7,350.

## Loan counts by genre

| Genre | Loans | Recorded fines (INR) |
|---|---:|---:|
| Fiction | 27 | 1405 |
| Science | 22 | 1210 |
| History | 22 | 1255 |
| Business | 21 | 2335 |
| Technology | 15 | 950 |
| Literature | 11 | 195 |

## Loan counts by city

| City | Loans | Recorded fines (INR) |
|---|---:|---:|
| Jaipur | 26 | 1625 |
| Mumbai | 25 | 1630 |
| Pune | 25 | 1870 |
| Delhi | 23 | 2000 |
| Gurugram | 19 | 225 |

These figures are calculated from the generated cleaned JSON and are expected reference values. Execute the MongoDB scripts to produce the database outputs.