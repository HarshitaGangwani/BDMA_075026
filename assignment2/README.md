# Assignment 2 — Food delivery analytics
Harshita Gangwani | 075026 | Section K

## Source and setup
[Food Delivery NoSQL Database (MongoDB)](https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb), GenerateRealData. Synthetic data; not actual market transactions. Licence and exact date coverage still need verification. Download the original archive, extract it and import each collection in Compass using the names below, preserving Extended JSON types. Use database Food_Delivery_Project. Do not publish credentials or customer-level records.

## Model
| Collection | Unit | Key relationships |
|---|---|---|
| Orders | Order | customer_id → Customers._id; restaurant_id → Restaurants._id; courier_id → Couriers._id; items.menu_item_id → Restaurant_Menu._id |
| Customers | Customer | _id; loyalty_tier (string), signup_date (date) |
| Restaurants | Restaurant | _id; name, city (strings), cuisines (array) |
| Couriers | Courier | _id; city, vehicle_type |
| Restaurant_Menu | Menu item | restaurant_id → Restaurants._id; price (decimal) |
| Reviews | Review | order_id → Orders._id; customer_id → Customers._id; restaurant_id → Restaurants._id |

Orders uses string identifiers, status (string), placed_at and delivered_at (dates), subtotal and total (decimal), items (array). The Compass diagram is sample-based; relationship integrity still requires checks.

## Problem 1 — Restaurant and fulfilment performance
Stakeholder: restaurant partnerships / operations manager. Decision: prioritize partner support and investigate fulfilment issues. Population: orders and associated restaurants over the full imported observation period. Queries 1–5 measure delivered order volume, food subtotal, city and cuisine performance, completion rate (delivered/all orders; minimum 500 orders), and positive placement-to-delivery duration in minutes.

Theo's Grill leads food sales (573,054.87; 12,897 delivered orders). New York leads city volume (83,778). Italian-labelled restaurants lead attributed food sales; cuisine categories overlap and are not additive. The Happy Fork has 89.03% completion among 693 orders; investigate cancellation causes before assigning responsibility. City delivery averages range from 49.45 to 49.56 minutes, so city differences are small. Prioritize high-volume partners and investigate restaurant-level delays rather than city-wide interventions. Food subtotal is not profit or net revenue.

## Problem 2 — Customer ordering and repeat-purchase behaviour
Stakeholder: CRM / retention manager. Decision: target second-order conversion and assess loyalty segmentation. Population: customers with at least one delivered order during the full imported period. Queries 6–9 measure repeat share (two or more delivered orders / customers with at least one), frequency, loyalty tier and cumulative order total.

58,133 purchasing customers include 54,234 repeat and 3,899 one-time customers (93.29% repeat). Average orders per purchasing customer: 5.01. Repeat customers average 302.62 cumulative spend versus 56.85 for one-time customers (dataset currency units). Loyalty-tier average frequency is similar (4.92–5.03). Test second-order incentives and evaluate incremental impact; do not infer that loyalty tiers cause repeat purchases. This is not a time-window retention rate or lifetime value estimate.

## Reproduction
Run `mongosh <your-private-connection> --file assignment2/queries/analysis.js` locally, or paste each aggregation array into Orders → Aggregations in Compass. The nine queries are read-only. Match outputs against [results.json](outputs/results.json), consolidated from student exports (ties may appear in different order). Match filters records, group aggregates, lookup joins, unwind expands arrays, project shapes output, sort ranks, limit restricts results, set computes duration, bucket segments frequency.

## Validation and limitations
City counts sum to 291,042 delivered orders; delivery-time counts agree city by city. Frequency buckets and loyalty-tier counts both sum to 58,133; repeat plus one-time counts also reconcile. These are output-level checks, not a completed raw-data cleaning audit. No source records were changed by the analysis scripts. Pending: exact collection counts, date coverage, missing/invalid values, reference checks, licence confirmation and original screenshot upload. The generated dataset cannot establish real market behaviour or causal effects.

## AI disclosure
ChatGPT assisted with query design, debugging, reconstructing scripts, consolidating exported outputs and drafting documentation. Student executed queries in Compass and captured results. Review and verify before submission.
