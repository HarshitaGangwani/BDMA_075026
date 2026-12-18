# Data quality validation

Source: original Kaggle archive, JSONL representation. All records scanned locally; no live Atlas changes made.

| Collection | Before | After (unchanged) | Duplicate IDs |
|---|---:|---:|---:|
| Couriers | 2040 | 2040 | 0 |
| Customers | 59160 | 59160 | 0 |
| Restaurants | 306 | 306 | 0 |
| Restaurant_Menu | 7344 | 7344 | 0 |
| Orders | 316200 | 316200 | 0 |
| Reviews | 127500 | 127500 | 0 |
| Total | 512550 | 512550 | 0 |

All following checks returned zero violations: menu restaurant references; non-null order customer, restaurant and courier references; order menu item references and restaurant ownership; review order/customer/restaurant consistency; review ratings outside 1–5; delivered orders with absent or non-positive delivery timestamps.

Order placement range (UTC): 2025-01-01T08:01:59Z to 2026-03-31T23:53:38Z.
Status counts: delivered 291042, cancelled 25158.
Independent source reconciliation: New York 83778, Los Angeles 49737, Chicago 49615, San Francisco 39336, Austin 36185, Seattle 32391 delivered orders. Purchasing customers 58133; repeat customers 54234; one-time 3899; mean cumulative spend 286.1379681076153. These match the corresponding Compass outputs.

No cleaning deletions were necessary for the checks performed. Analysis filters are not source deletions. This is a targeted audit of the original archive, not exhaustive schema validation or proof of live Atlas integrity.
