# Collection relationships

| Source | Target | Cardinality | Foreign key |
|---|---|---|---|
| Guests | Bookings | 1:N | Bookings.guest_id → Guests._id |
| Rooms | Bookings | 1:N | Bookings.room_id → Rooms._id |
| Bookings | Payments | 1:1 | Payments.booking_id → Bookings._id |
| Bookings | Reviews | 1:0 or 1 | Reviews.booking_id → Bookings._id |

```mermaid
erDiagram
 GUESTS ||--o{ BOOKINGS : makes
 ROOMS ||--o{ BOOKINGS : reserves
 BOOKINGS ||--|| PAYMENTS : has
 BOOKINGS ||--o| REVIEWS : receives
```

Every document has a unique string _id. Related collections use references rather than embedding: guests and rooms are reused by multiple reservations, and payment and review records have distinct lifecycles. The booking stores its own quoted value so it represents the transaction. No embedded entities; scalar fields stay with their owning document. Joins use $lookup. MongoDB does not enforce these foreign keys by default. The [Compass model screenshot](../screenshots/11_relationship_model.webp) is included. Compass generated the diagram from a sample and visibly detected the Payments–Bookings and Reviews–Bookings links; the Guests and Rooms links are documented in the full diagram and table above and were verified by the zero-orphan checks and successful relationship-aware queries.
