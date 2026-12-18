// Reconstructed from the Compass pipelines executed by the student.
const d = db.getSiblingDB("Food_Delivery_Project");
print("1. top_restaurants");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_orders": {
        "$sum": 1
      },
      "food_sales": {
        "$sum": "$subtotal"
      }
    }
  },
  {
    "$lookup": {
      "from": "Restaurants",
      "localField": "_id",
      "foreignField": "_id",
      "as": "restaurant"
    }
  },
  {
    "$unwind": "$restaurant"
  },
  {
    "$project": {
      "_id": 0,
      "restaurant_id": "$_id",
      "restaurant_name": "$restaurant.name",
      "city": "$restaurant.city",
      "total_orders": 1,
      "food_sales": 1
    }
  },
  {
    "$sort": {
      "food_sales": -1
    }
  },
  {
    "$limit": 10
  }
]).toArray());

print("2. city_performance");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$restaurant_id",
      "orders": {
        "$sum": 1
      },
      "food_sales": {
        "$sum": "$subtotal"
      }
    }
  },
  {
    "$lookup": {
      "from": "Restaurants",
      "localField": "_id",
      "foreignField": "_id",
      "as": "restaurant"
    }
  },
  {
    "$unwind": "$restaurant"
  },
  {
    "$group": {
      "_id": "$restaurant.city",
      "restaurants": {
        "$sum": 1
      },
      "delivered_orders": {
        "$sum": "$orders"
      },
      "food_sales": {
        "$sum": "$food_sales"
      }
    }
  },
  {
    "$sort": {
      "food_sales": -1
    }
  }
]).toArray());

print("3. cuisine_performance");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$restaurant_id",
      "orders": {
        "$sum": 1
      },
      "food_sales": {
        "$sum": "$subtotal"
      }
    }
  },
  {
    "$lookup": {
      "from": "Restaurants",
      "localField": "_id",
      "foreignField": "_id",
      "as": "restaurant"
    }
  },
  {
    "$unwind": "$restaurant"
  },
  {
    "$unwind": "$restaurant.cuisines"
  },
  {
    "$group": {
      "_id": "$restaurant.cuisines",
      "restaurants": {
        "$sum": 1
      },
      "delivered_orders": {
        "$sum": "$orders"
      },
      "food_sales": {
        "$sum": "$food_sales"
      }
    }
  },
  {
    "$sort": {
      "food_sales": -1
    }
  }
]).toArray());

print("4. completion_rate");
printjson(d.Orders.aggregate([
  {
    "$group": {
      "_id": "$restaurant_id",
      "total_orders": {
        "$sum": 1
      },
      "delivered_orders": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$status",
                "delivered"
              ]
            },
            1,
            0
          ]
        }
      },
      "cancelled_orders": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$status",
                "cancelled"
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$match": {
      "total_orders": {
        "$gte": 500
      }
    }
  },
  {
    "$lookup": {
      "from": "Restaurants",
      "localField": "_id",
      "foreignField": "_id",
      "as": "restaurant"
    }
  },
  {
    "$unwind": "$restaurant"
  },
  {
    "$project": {
      "_id": 0,
      "restaurant_id": "$_id",
      "restaurant_name": "$restaurant.name",
      "city": "$restaurant.city",
      "total_orders": 1,
      "delivered_orders": 1,
      "cancelled_orders": 1,
      "completion_rate": {
        "$multiply": [
          {
            "$divide": [
              "$delivered_orders",
              "$total_orders"
            ]
          },
          100
        ]
      }
    }
  },
  {
    "$sort": {
      "completion_rate": 1
    }
  },
  {
    "$limit": 10
  }
]).toArray());

print("5. delivery_time");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "placed_at": {
        "$type": "date"
      },
      "delivered_at": {
        "$type": "date"
      }
    }
  },
  {
    "$set": {
      "delivery_time_minutes": {
        "$divide": [
          {
            "$subtract": [
              "$delivered_at",
              "$placed_at"
            ]
          },
          60000
        ]
      }
    }
  },
  {
    "$match": {
      "delivery_time_minutes": {
        "$gt": 0
      }
    }
  },
  {
    "$lookup": {
      "from": "Restaurants",
      "localField": "restaurant_id",
      "foreignField": "_id",
      "as": "restaurant"
    }
  },
  {
    "$unwind": "$restaurant"
  },
  {
    "$group": {
      "_id": "$restaurant.city",
      "total_delivered_orders": {
        "$sum": 1
      },
      "average_delivery_time": {
        "$avg": "$delivery_time_minutes"
      },
      "fastest_delivery": {
        "$min": "$delivery_time_minutes"
      },
      "longest_delivery": {
        "$max": "$delivery_time_minutes"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "city": "$_id",
      "total_delivered_orders": 1,
      "average_delivery_time": {
        "$round": [
          "$average_delivery_time",
          2
        ]
      },
      "fastest_delivery": {
        "$round": [
          "$fastest_delivery",
          2
        ]
      },
      "longest_delivery": {
        "$round": [
          "$longest_delivery",
          2
        ]
      }
    }
  },
  {
    "$sort": {
      "average_delivery_time": -1
    }
  }
]).toArray());

print("6. repeat_customers");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$customer_id",
      "delivered_orders": {
        "$sum": 1
      },
      "total_spend": {
        "$sum": "$total"
      }
    }
  },
  {
    "$group": {
      "_id": null,
      "total_customers": {
        "$sum": 1
      },
      "repeat_customers": {
        "$sum": {
          "$cond": [
            {
              "$gt": [
                "$delivered_orders",
                1
              ]
            },
            1,
            0
          ]
        }
      },
      "one_time_customers": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$delivered_orders",
                1
              ]
            },
            1,
            0
          ]
        }
      },
      "average_orders_per_customer": {
        "$avg": "$delivered_orders"
      },
      "average_customer_spend": {
        "$avg": "$total_spend"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "total_customers": 1,
      "repeat_customers": 1,
      "one_time_customers": 1,
      "repeat_customer_percentage": {
        "$multiply": [
          {
            "$divide": [
              "$repeat_customers",
              "$total_customers"
            ]
          },
          100
        ]
      },
      "average_orders_per_customer": 1,
      "average_customer_spend": 1
    }
  }
]).toArray());

print("7. loyalty_tier");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$customer_id",
      "delivered_orders": {
        "$sum": 1
      },
      "total_spend": {
        "$sum": "$total"
      }
    }
  },
  {
    "$lookup": {
      "from": "Customers",
      "localField": "_id",
      "foreignField": "_id",
      "as": "customer"
    }
  },
  {
    "$unwind": "$customer"
  },
  {
    "$group": {
      "_id": "$customer.loyalty_tier",
      "customers": {
        "$sum": 1
      },
      "average_orders": {
        "$avg": "$delivered_orders"
      },
      "average_customer_spend": {
        "$avg": "$total_spend"
      },
      "repeat_customers": {
        "$sum": {
          "$cond": [
            {
              "$gt": [
                "$delivered_orders",
                1
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "loyalty_tier": "$_id",
      "customers": 1,
      "average_orders": 1,
      "average_customer_spend": 1,
      "repeat_customers": 1
    }
  },
  {
    "$sort": {
      "average_orders": -1
    }
  }
]).toArray());

print("8. order_frequency");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$customer_id",
      "orders": {
        "$sum": 1
      }
    }
  },
  {
    "$bucket": {
      "groupBy": "$orders",
      "boundaries": [
        1,
        2,
        4,
        6,
        11,
        21,
        1000
      ],
      "default": "1000+",
      "output": {
        "customers": {
          "$sum": 1
        },
        "average_orders": {
          "$avg": "$orders"
        }
      }
    }
  }
]).toArray());

print("9. customer_spending");
printjson(d.Orders.aggregate([
  {
    "$match": {
      "status": "delivered"
    }
  },
  {
    "$group": {
      "_id": "$customer_id",
      "orders": {
        "$sum": 1
      },
      "total_spend": {
        "$sum": "$total"
      }
    }
  },
  {
    "$group": {
      "_id": {
        "$cond": [
          {
            "$gt": [
              "$orders",
              1
            ]
          },
          "Repeat customer",
          "One-time customer"
        ]
      },
      "customers": {
        "$sum": 1
      },
      "average_orders": {
        "$avg": "$orders"
      },
      "average_total_spend": {
        "$avg": "$total_spend"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "customer_type": "$_id",
      "customers": 1,
      "average_orders": 1,
      "average_total_spend": 1
    }
  }
]).toArray());