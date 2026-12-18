# Assignment 1 — Hotel Management
**Harshita Gangwani | 075026 | Section K**

## Dataset — Hotel Management
Self-created synthetic dataset for a fictional hotel, covering 2025 bookings. All guest identities are fictional. Database: `Hotel_Data`. The study demonstrates data modeling, cleaning, validation and MongoDB queries for hotel operations.

| Collection | Documents | Main parameters |
|---|---:|---|
| Guests | 500 | _id, name, city, email |
| Rooms | 80 | _id, room_number, room_type, nightly_rate, capacity |
| Bookings | 1,500 | _id, guest_id, room_id, check_in, check_out, nights, status, booking_channel, booking_value |
| Payments | 1,500 | _id, booking_id, amount, status, method |
| Reviews | 800 | _id, booking_id, rating, review_date |
| **Total** | **4,380** | |

[Raw dataset](data/raw/) · [Cleaned dataset](data/cleaned/) · [Generation method](documentation/generation.md) · [Data dictionary](documentation/data_dictionary.md) · [Sample documents](documentation/sample_documents.json)

## Relationships
Guests and Rooms each link to many Bookings. Each booking has one payment and may have one review. [Relationship model and explanation](documentation/relationships.md). The [Compass data model screenshot](screenshots/11_relationship_model.webp) has also been included.

## Cleaning
Five intentional errors were corrected: blank city, whitespace, uppercase email, inconsistent channel and invalid rating. No records were removed; one invalid rating is retained as null. [Cleaning log](documentation/cleaning.md) · [Source validation results](outputs/source_validation.json). Compass confirmed five documents modified, all 4,380 retained and no broken references. [Before](screenshots/08_validation_before.webp) · [Cleaning](screenshots/09_cleaning.webp) · [After](screenshots/10_validation_after.webp) · [Database import](screenshots/00_database_import.webp).

## Analysis — final insights
- 90% of bookings were completed; 10% were cancelled.
- The ten highest-value completed bookings were ₹32,500 each.
- The filtered Deluxe rooms cost ₹4,000 per night and accommodate three guests.
- Suites contributed ₹88,20,500, Deluxe ₹56,68,000 and Standard ₹34,30,000; each had 450 completed bookings.
- The top ten guests each had three completed stays.
- Paid revenue was ₹1,79,18,500, reconciling exactly with completed bookings; cancelled bookings had zero paid value.
- 799 valid reviews averaged 3.00/5; 311 had ratings of 4 or 5.

[Analysis report](analysis_report.md) · [Runnable queries](queries/) · [Actual Compass JSON outputs](outputs/results/) · [All Compass screenshots](screenshots/) · [Reconciliation](outputs/reconciliation.json)

## Reproduce
Import the raw JSON in Compass or run `mongosh "<private URI>" --file queries/create.js` from this folder in an empty Hotel_Data database. Run validate.js, clean.js, validate.js again and analysis.js (or each JSON pipeline in Compass). Keep the connection string private. [Execution guide](documentation/execution_guide.md).

The synthetic source does not represent actual demand or customer loyalty. Actual query results were executed by the student in Compass; the source checks are independent file-level calculations.

The student selected the hotel management domain, approved the five-collection data design, imported and validated the data, and executed the MongoDB queries; AI assisted with synthetic data generation, field and query design, and documentation.
