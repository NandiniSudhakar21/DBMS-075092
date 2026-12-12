# Cleaning and Validation Log

## Preparation steps
1. Preserved the original CSV unchanged in `dataset/Original_Food_Delivery_Dataset.csv`.
2. Created `dataset/Cleaned_Food_Delivery_Dataset.csv` as a reproducible analysis copy.
3. Standardized `order_date` from DD-MM-YYYY text to ISO YYYY-MM-DD.
4. Converted `order_value_inr`, `promised_minutes`, `delivery_minutes`, and `customer_rating` to numeric values where present.
5. Preserved expected nulls; no rows were deleted and no values were imputed.

## Validation results
- Total rows: 800
- Unique `order_id` values: 800
- Duplicate `order_id` values: 0
- Delivered: 674
- Cancelled: 126
- Missing values by column: see `../verification/verified_results.json`.

## Null-value interpretation
Cancelled orders do not have an actual delivery duration or customer rating. Delivered orders do not have a cancellation reason. These are structurally not applicable values, not values to replace with zero.

## Evidence note
The query evidence PDF includes the actual MongoDB shell screenshots provided. One intermediate screenshot appears to report a different missing `order_value_inr` count from the CSV and later core-field validation evidence. This discrepancy is disclosed rather than silently reconciled. The CSV-level independent validation is recorded in `verified_results.json`.

## Reproducibility
The original MongoDB script is retained in `queries/Food_Delivery_MongoDB_Queries.js`. The supporting verification script is `verification/verify_dataset.py`.
