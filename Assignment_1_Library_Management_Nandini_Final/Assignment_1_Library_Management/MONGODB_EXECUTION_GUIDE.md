# MongoDB Execution Guide (simple steps)

## Step 1 — Import raw JSON
In MongoDB Compass, connect to your cluster. Create database `library_lending_db`. Create/import:
- `data/raw/members_raw.json` → collection `raw_members`
- `data/raw/books_raw.json` → collection `raw_books`
- `data/raw/loans_raw.json` → collection `raw_loans`

Use Import File → JSON. The files are JSON arrays.

## Step 2 — Open mongosh
Open mongosh from Compass or your terminal. Run:
`mongosh "YOUR_CONNECTION_STRING" --file queries/01_clean_and_validate.js`
Replace the placeholder with your own connection string. Do not share credentials.

## Step 3 — Run basic queries
`mongosh "YOUR_CONNECTION_STRING" --file queries/02_mongodb_basics_and_relationships.js`

## Step 4 — Run optional summary aggregations
`mongosh "YOUR_CONNECTION_STRING" --file queries/03_summary_aggregations.js`

## Step 5 — Compare
Compare counts with `verification/EXPECTED_RESULTS.md`. If the output differs, check that all three raw files were imported into the correct database and collection names.
