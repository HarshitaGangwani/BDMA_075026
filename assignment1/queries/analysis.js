(() => {
const d=db.getSiblingDB("Hotel_Data");
print("01_completed_bookings"); printjson(d.Bookings.aggregate([{"$match": {"status": "completed"}}, {"$project": {"_id": 1, "guest_id": 1, "room_id": 1, "booking_value": 1}}, {"$sort": {"booking_value": -1, "_id": 1}}, {"$limit": 10}]).toArray());
print("02_room_filter"); printjson(d.Rooms.aggregate([{"$match": {"room_type": "Deluxe", "capacity": {"$gte": 3}}}, {"$project": {"_id": 1, "room_number": 1, "nightly_rate": 1}}, {"$sort": {"room_number": 1}}, {"$limit": 10}]).toArray());
print("03_status_counts"); printjson(d.Bookings.aggregate([{"$group": {"_id": "$status", "bookings": {"$sum": 1}}}, {"$sort": {"_id": 1}}]).toArray());
print("04_room_type_revenue"); printjson(d.Bookings.aggregate([{"$match": {"status": "completed"}}, {"$lookup": {"from": "Rooms", "localField": "room_id", "foreignField": "_id", "as": "room"}}, {"$unwind": "$room"}, {"$group": {"_id": "$room.room_type", "bookings": {"$sum": 1}, "revenue": {"$sum": "$booking_value"}}}, {"$sort": {"revenue": -1}}]).toArray());
print("05_guest_frequency"); printjson(d.Bookings.aggregate([{"$match": {"status": "completed"}}, {"$group": {"_id": "$guest_id", "stays": {"$sum": 1}}}, {"$lookup": {"from": "Guests", "localField": "_id", "foreignField": "_id", "as": "guest"}}, {"$unwind": "$guest"}, {"$project": {"_id": 1, "name": "$guest.name", "stays": 1}}, {"$sort": {"stays": -1, "_id": 1}}, {"$limit": 10}]).toArray());
print("06_payment_summary"); printjson(d.Payments.aggregate([{"$group": {"_id": "$status", "payments": {"$sum": 1}, "amount": {"$sum": "$amount"}}}, {"$sort": {"_id": 1}}]).toArray());
print("07_review_ratings"); printjson(d.Reviews.aggregate([{"$match": {"rating": {"$gte": 1, "$lte": 5}}}, {"$group": {"_id": "$rating", "reviews": {"$sum": 1}}}, {"$sort": {"_id": 1}}]).toArray());
})();
