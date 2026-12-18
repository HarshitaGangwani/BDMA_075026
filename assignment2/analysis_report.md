# Food Delivery Analytics — Analysis Report
Harshita Gangwani | 075026 | Section K

## Problem 1: Restaurant and order fulfilment performance
Objective: help the operations manager prioritize restaurant support.

| Query | Comparison | Finding | Business implication |
|---|---|---|---|
| 01 | Restaurants by delivered-order subtotal | Theo's Grill: 12,897 orders and 573,054.87 food sales | Prioritize service continuity for high-volume partners |
| 02 | Cities by order volume and food sales | New York leads with 83,778 delivered orders and 4,229,223 food sales | Allocate resources according to demand; compare per-restaurant productivity too |
| 03 | Restaurants grouped by cuisine | Italian-labelled restaurants lead attributed food sales at 4,699,391.67 | Investigate cuisine demand before expanding partnerships |
| 04 | Completion rates among restaurants with at least 500 orders | The Happy Fork completed 617 of 693 orders (89.03%) | Investigate cancellations before attributing responsibility |
| 05 | Placement-to-delivery duration by city | Visible city averages: Los Angeles and Seattle 49.56 minutes, New York 49.54, San Francisco 49.53 | Similar averages do not justify singling out a city; investigate restaurant-level variation |

Food sales are subtotals, not profit. Cuisine categories overlap, so attributed sales cannot be summed as unique sales. Query 05 selects positive durations with valid date fields.

## Problem 2: Customer ordering and repeat-purchase behaviour
Objective: help the CRM manager prioritize second-order conversion and evaluate loyalty segmentation.

| Query | Comparison | Finding | Business implication |
|---|---|---|---|
| 06 | One-time versus repeat purchasers | 54,234 of 58,133 purchasing customers repeated (93.29%); 3,899 ordered once | Test second-order incentives |
| 07 | Loyalty tiers | Average orders range from 4.92 (Gold) to 5.03 (Bronze) | Tier alone is not a strong differentiator of frequency |
| 08 | Delivered-order frequency | Largest bucket is 4–5 orders (17,854 customers), followed by 2–3 (17,215) | Segment campaigns by actual purchase frequency |
| 09 | Cumulative spending by purchase type | Repeat customers average 302.62 versus 56.85 for one-time customers | Evaluate incremental repeat purchasing rather than assuming higher basket value |

## Validation and limitations
The frequency bucket counts (3,899 + 17,215 + 17,854 + 16,154 + 2,648 + 363) reconcile to 58,133. Loyalty-tier counts also reconcile to 58,133. Repeat plus one-time counts reconcile to the same total. These are output checks, not a complete raw-data audit. No source records were modified. Repeat share is measured over the available observation period among customers with delivered orders, not a fixed-window retention rate. Spending is cumulative, not lifetime value. The dataset is synthetic and does not establish real-world trends or causal effects.

AI assisted with query design and report drafting; the student executed the queries in Compass.
