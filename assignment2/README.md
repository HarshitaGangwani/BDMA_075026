# Assignment 2 — Food Delivery Analytics
Harshita Gangwani | 075026 | Section K

## Business problems
1. Restaurant and order fulfilment performance.
2. Customer ordering and repeat-purchase behaviour.

## Dataset
[Food Delivery NoSQL Database (MongoDB)](https://www.kaggle.com/datasets/generaterealdata/food-delivery-nosql-database-mongodb), synthetic data. Download the original archive from Kaggle. The archive contains MongoDB JSON arrays and JSONL alternatives. Raw redistribution is avoided because the licence has not been confirmed and the orders JSON exceeds GitHub's 100 MiB file limit.

Extract the archive and import the six files in its mongodb folder into Food_Delivery_Project using Compass (JSON import). Map couriers.json to Couriers, customers.json to Customers, orders.json to Orders, restaurant_menu_items.json to Restaurant_Menu, restaurants.json to Restaurants and reviews.json to Reviews. Preserve BSON date and decimal types.

## Relationships
Orders.customer_id → Customers._id; Orders.restaurant_id → Restaurants._id; Orders.courier_id → Couriers._id; Orders.items.menu_item_id → Restaurant_Menu._id. Restaurant_Menu.restaurant_id → Restaurants._id. Reviews references Orders, Customers and Restaurants through order_id, customer_id and restaurant_id.

## Analysis
[Runnable pipelines](queries/analysis.js) | [Query outputs](outputs/results.json) | [Analysis report](analysis_report.md)

Execute queries 1–9 in order using mongosh with a private connection or paste each pipeline into Orders → Aggregations in Compass. Queries are read-only. Expected results include 58,133 customers with delivered orders, 54,234 repeat customers and New York with 83,778 delivered orders. Analysis covers order placements from 1 January 2025 to 31 March 2026 (UTC). Food subtotal is not profit; cuisine categories overlap; repeat share is not a fixed-window retention metric. Synthetic data cannot establish real market behaviour.

Preparation: delivered-order filters for sales and customer analysis, positive valid-date durations for delivery analysis, and a 500-order minimum for completion-rate ranking. Output reconciliation is documented in the report; targeted source validation is documented in [Data validation](documentation/data_validation.md). Live Atlas integrity has not been independently checked.

AI assisted with pipeline design and documentation; the student executed the queries in Compass.
