# Dataset generation

The dataset is entirely synthetic and designed for a fictional single hotel. No actual guest identities, emails or hotel transactions are used. The generation was performed using seeded Python pseudorandom choices (seed 75026), with sequential string IDs. The included raw JSON is the reproducible source.

- Guests: 500 fictional labels, four example cities and non-deliverable example.invalid email addresses.
- Rooms: 80 numbered rooms (101–180), alternating Standard, Deluxe and Suite at INR 2,500, 4,000 and 6,500 per night and capacities 2, 3 and 4.
- Bookings: 1,500 records distributed cyclically among guest and room IDs. Check-ins start in 2025, scheduled in non-overlapping 19-day room slots with a random 0–9-day offset; stays last 1–5 nights. Every tenth booking is cancelled. Channel is selected from Direct, OTA and Phone. Quoted value = nightly rate × nights.
- Payments: exactly one record per booking; completed bookings have paid amount equal to quoted value while cancelled reservations have a void payment of zero.
- Reviews: 800 records for the first 800 completed bookings, dated the day after checkout, with integer ratings originally selected from 1–5. Data errors were deliberately introduced in five raw documents to demonstrate cleaning; see the cleaning log.

This is an educational simulation, not an external data source or representative sample. The dates cover 2025 check-ins; all amounts are INR. IDs, cancellation frequency, pricing and review selection are design choices, not real observations.
