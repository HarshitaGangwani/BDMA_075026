# Assignment 2 — Food Delivery Analytics
Harshita Gangwani | 075026 | Section K

## Dataset
[Food Delivery Dataset](https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb)

The dataset contains 512,550 synthetic records across six MongoDB collections, representing food delivery transactions, customers, restaurants, menus, couriers and reviews. Order placements cover January 2025 to March 2026.

| Collection | Records | Key parameters |
|---|---:|---|
| Customers | 59,160 | _id, full_name, email, phone, addresses, signup_date, loyalty_tier, referral_code |
| Orders | 316,200 | _id, customer_id, restaurant_id, courier_id, status, placed_at, accepted_at, picked_up_at, delivered_at, items, subtotal, delivery_fee, discount, tip, total, payment_method, platform |
| Restaurants | 306 | _id, name, city, cuisines, average_rating, price_level, is_active, latitude, longitude, opening_hour, closing_hour |
| Restaurant_Menu | 7,344 | _id, restaurant_id, item_name, category, price, is_available, is_vegetarian |
| Couriers | 2,040 | _id, full_name, city, vehicle_type, rating, is_active, joined_date |
| Reviews | 127,500 | _id, order_id, customer_id, restaurant_id, rating, comment, created_at |

## Business problems
1. **Restaurant and order fulfilment performance:** Compare restaurant sales, order volumes, city and cuisine performance, completion rates and delivery durations to identify operational improvement opportunities.
2. **Customer ordering and repeat-purchase behaviour:** Examine purchase frequency, repeat purchasing, loyalty tiers and cumulative spending to identify customer segments and opportunities for second-order conversion.

## Relationships
- Orders connects to Customers, Restaurants and Couriers through their respective IDs.
- Orders.items.menu_item_id connects to Restaurant_Menu._id.
- Restaurant_Menu connects to Restaurants through restaurant_id.
- Reviews connects to Orders, Customers and Restaurants through their respective IDs.

The MongoDB Compass data model screenshot has also been included in the [screenshots ZIP](outputs/BDMA_Assignment2_Screenshots.zip).

## Analysis — final insights
- Theo's Grill leads the restaurant sales ranking with 12,897 delivered orders and food sales of 573,054.87.
- New York records the highest city-level order volume (83,778 delivered orders) and food sales (4,229,223).
- Italian-labelled restaurants lead attributed cuisine sales (4,699,391.67). Cuisine categories overlap.
- The Happy Fork has a completion rate of 89.03% (617 of 693 orders), indicating an opportunity to investigate cancellations.
- Average delivery times are approximately 49.5 minutes across the displayed cities, with little variation.
- Of 58,133 customers with delivered orders, 54,234 are repeat purchasers (93.29%) and 3,899 are one-time purchasers.
- Loyalty tiers show similar ordering frequency, ranging from 4.92 to 5.03 orders per customer.
- The largest frequency segment is customers with 4–5 delivered orders (17,854).
- Repeat customers average 302.62 in cumulative spending, compared with 56.85 for one-time customers.

## Supporting files
- [MongoDB aggregation pipelines](queries/analysis.js)
- [Query outputs](outputs/results.json)
- [Detailed analysis report](analysis_report.md)
- [Data validation report](documentation/data_validation.md)
- [Database model and query screenshots](outputs/BDMA_Assignment2_Screenshots.zip)

## Reproducibility and limitations
Download the linked dataset and import its MongoDB JSON files into Food_Delivery_Project using Compass. Map couriers.json, customers.json, orders.json, restaurants.json, restaurant_menu_items.json and reviews.json to the six collection names above, preserving BSON types. Run queries 1–9 from analysis.js in mongosh or Compass and compare with results.json. Sales and customer queries filter delivered orders; delivery duration uses valid positive date differences; completion ranking uses a 500-order minimum. Source checks found no duplicate IDs or violations in the tested relationships; no records were removed. Food sales are subtotals, not profit; repeat share is not fixed-window retention. Findings describe synthetic data, not real market behaviour.

AI assisted with query design and documentation; queries were executed in Compass by the student.
