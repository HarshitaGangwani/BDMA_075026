# Data cleaning and validation

Data is synthetic. No documents are removed. Five deliberate issues are identified in the raw file and fixed by the cleaning script.

| Issue | Raw ID | Correction | Before | After |
|---|---|---|---:|---:|
| Padded city | G0001 | Trim city whitespace | 1 | 0 |
| Blank city | G0002 | Replace with Unknown | 1 | 0 |
| Uppercase email | G0003 | Lowercase | 1 | 0 |
| Inconsistent channel | B00001 | Normalize Direct | 1 | 0 |
| Rating outside 1–5 | V0001 | Set null (unknown) | 1 | 0 |
| Unknown rating | V0001 | Retain missing indicator | 0 | 1 |

Independent source checks compare raw JSON against expected cleaned JSON: see [source validation](../outputs/source_validation.json). Counts remain 500 guests, 80 rooms, 1,500 bookings, 1,500 payments and 800 reviews (4,380 total). The source check also verifies duplicates, references, dates, values and payment reconciliation. The review aggregation excludes the one unknown/invalid rating and returns 799 valid ratings, consistent with the cleaned source. The seven actual Compass query exports reconcile exactly with independent calculations.

## MongoDB execution evidence

- [Database import](../screenshots/00_database_import.webp): five collections and 4,380 documents.
- [Before cleaning](../screenshots/08_validation_before.webp): one occurrence of each of the five seeded issues, zero unknown ratings, zero orphaned references across all four checks, and zero invalid stays.
- [Cleaning](../screenshots/09_cleaning.webp): Guests matched 500, modified 3; Bookings matched 1,500, modified 1; Reviews matched 1, modified 1. Five documents modified in total; no upserts.
- [After cleaning](../screenshots/10_validation_after.webp): all five seeded issue counts became zero; one unknown rating was retained. Collection counts were unchanged, and all four reference checks and invalid stay checks remained clear.

These are genuine screenshots of the student’s Compass shell execution.
