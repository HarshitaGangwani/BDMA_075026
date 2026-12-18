# Data dictionary

## Guests (500 records)
| Field | BSON type | Meaning | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | string | Guest identifier | Unique nonempty string | No |
| `name` | string | Fictional guest label | Fictional Guest + number | No |
| `city` | string | Home city or Unknown | Delhi, Mumbai, Pune, Jaipur, Unknown | No |
| `email` | string | Fictional email | Lowercase example.invalid | No |

## Rooms (80 records)
| Field | BSON type | Meaning | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | string | Room identifier | Unique nonempty string | No |
| `room_number` | int32 | Room number | 101–180, unique | No |
| `room_type` | string | Room category | Standard, Deluxe, Suite | No |
| `nightly_rate` | int32 | INR per night | 2500, 4000, 6500 INR | No |
| `capacity` | int32 | Maximum guests | 2–4 persons | No |

## Bookings (1500 records)
| Field | BSON type | Meaning | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | string | Booking identifier | Unique nonempty string | No |
| `guest_id` | string | Guest reference | Existing Guests._id | No |
| `room_id` | string | Room reference | Existing Rooms._id | No |
| `check_in` | date | Arrival UTC date | BSON date, 2025 | No |
| `check_out` | date | Departure UTC date | BSON date after check_in | No |
| `nights` | int32 | Length of stay | 1–5 nights | No |
| `status` | string | Completed or cancelled | completed or cancelled (Bookings); paid or void (Payments) | No |
| `booking_channel` | string | Acquisition channel | Direct, OTA, Phone | No |
| `booking_value` | int32 | Quoted INR amount | Rate × nights (INR) | No |

## Payments (1500 records)
| Field | BSON type | Meaning | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | string | Payment identifier | Unique nonempty string | No |
| `booking_id` | string | Booking reference | Existing Bookings._id | No |
| `amount` | int32 | Paid INR amount | Nonnegative INR; 0 for void | No |
| `status` | string | Paid or void | completed or cancelled (Bookings); paid or void (Payments) | No |
| `method` | string | Payment method | Card, UPI, Cash | No |

## Reviews (800 records)
| Field | BSON type | Meaning | Allowed values / units | Missing allowed? |
|---|---|---|---|---|
| `_id` | string | Review identifier | Unique nonempty string | No |
| `booking_id` | string | Booking reference | Existing Bookings._id | No |
| `rating` | int32 / null | 1–5 or null if invalid | 1–5 or null (unknown) | Yes, null only |
| `review_date` | date | Review UTC date | BSON date after checkout | No |
