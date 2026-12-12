# Food Delivery MongoDB Assignment 2

## Project contents
- `Food_Delivery_Assignment_2_Report.docx` — final report at the project root; a copy is also in `report/`.
- `dataset/` — original student-supplied CSV and a standardized analysis copy.
- `documentation/` — dataset description, data dictionary, cleaning/validation log, and business analysis.
- `queries/` — individual MongoDB scripts for validation and both business problems, plus a consolidated script.
- `outputs/query_evidence/` — supplied MongoDB query-output PDF.
- `outputs/dashboard/` — supplied Atlas Charts dashboard PDF, page images, and dashboard guide.
- `verification/` — independently calculated CSV-level results and a Python verification script.

## MongoDB import
1. Open MongoDB Compass and connect to your deployment.
2. Create/select database `Food_Delivery_Assignment`.
3. Create/select collection `Food_Delivery_Assignment`.
4. Import `dataset/Original_Food_Delivery_Dataset.csv` as CSV and enable “First row contains field names”.
5. Run the scripts in `queries/` in the order shown in `queries/README.md`.

## Data integrity and provenance
The original CSV is preserved. The cleaned copy standardizes date/numeric types without deleting records or replacing structurally not-applicable nulls. The CSV was supplied by the student; no publisher or download URL was embedded in the file, so none has been invented. The query evidence contains one intermediate missing-value result that differs from the CSV-level check; this is transparently disclosed in the cleaning log and report.

## Submission note
Review the cover-page details and, if available, add the original download URL to `documentation/Dataset_Description.md` before final submission.
