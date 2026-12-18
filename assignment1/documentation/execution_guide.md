# Compass execution checklist
1. Create Hotel_Data with Guests collection; create Rooms, Bookings, Payments, Reviews. Import corresponding data/raw JSON arrays using Add Data > Import JSON. Capture 00_database.png.
2. Open embedded MongoDB shell; paste validate.js; capture 01_validation_before.png (multiple images if needed). Paste clean.js; capture 02_cleaning.png. Paste validate.js again; capture 03_validation_after.png. Save actual shell outputs as text.
3. Data Modeling: generate model from Hotel_Data; verify/add the four relationships in relationships.md; capture 04_model.png.
4. Run each JSON array in Aggregations text mode, click Run, Export Data as JSON and capture screenshot. Use collection mapping below. Save both with matching numbered names.
- 01_completed_bookings: Bookings
- 02_room_filter: Rooms
- 03_status_counts: Bookings
- 04_room_type_revenue: Bookings
- 05_guest_frequency: Bookings
- 06_payment_summary: Payments
- 07_review_ratings: Reviews
5. Compare actual results with expected Python checks, explain discrepancies, review the analysis report. Do not upload credentials.
