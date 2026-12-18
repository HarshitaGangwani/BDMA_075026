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

The corrected MongoDB shell before/after and cleaning screenshots have not yet been provided; no fabricated shell output is included.
