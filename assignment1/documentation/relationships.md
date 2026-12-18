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

Every document has a unique string _id. Related collections use references rather than embedding: guests and rooms are reused by multiple reservations, and payment and review records have distinct lifecycles. The booking stores its own quoted value so it represents the transaction. No embedded entities; scalar fields stay with their owning document. Joins use $lookup. MongoDB does not enforce these foreign keys by default. A model diagram is supplied above; Compass model screenshot has not yet been provided.
