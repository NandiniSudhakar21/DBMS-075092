# Data Dictionary

All fields are generated for a synthetic educational example. `Date` fields are stored as BSON Date after cleaning. Fine values are in INR.

## members_clean
| Field | Type | Meaning | Allowed values / unit | Missing allowed? |
|---|---|---|---|---|
| member_id | Integer | Unique member identifier | 1001–1030 | No |
| member_name | String | Display name | Non-empty text | No |
| city | String | Member city | Delhi, Mumbai, Pune, Jaipur, Gurugram | No |
| membership_type | String | Membership category | Student, Faculty, Public | No |
| join_date | Date | Membership start date | Valid date | No |
| active | Boolean | Membership currently active | true/false | No |

## books_clean
| Field | Type | Meaning | Allowed values / unit | Missing allowed? |
|---|---|---|---|---|
| book_id | Integer | Unique book identifier | 2001–2025 | No |
| title | String | Book title | Non-empty text | No |
| author | String | Author name | Non-empty text | No |
| genre | String | Subject/genre | Fiction, Science, Business, History, Technology, Literature | No |
| publication_year | Integer | Publication year | 2005–2024 | No |
| copies_owned | Integer | Library copies held | Positive whole number | No |

## loans_clean
| Field | Type | Meaning | Allowed values / unit | Missing allowed? |
|---|---|---|---|---|
| loan_id | Integer | Unique loan identifier | 3001 onwards | No |
| member_id | Integer | Referenced member | Must match members_clean.member_id | No |
| book_id | Integer | Referenced book | Must match books_clean.book_id | No |
| loan_date | Date | Date loan was issued | Valid date in study period | No |
| due_date | Date | Expected return date | 14 days after loan date | No |
| return_date | Date or null | Actual return date | Valid date or null if not returned | Yes |
| status | String | Loan state | Returned, Issued, Overdue | No |
| fine_inr | Number | Fine recorded | INR, non-negative | No |

## Missing-value rules
`return_date` is null for loans that have not been returned (Issued/Overdue). This is meaningful, not an error. The cleaned dataset does not use null for IDs, dates of issue, status or fine.
