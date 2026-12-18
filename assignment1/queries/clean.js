(() => {
const d=db.getSiblingDB("Hotel_Data");
printjson(d.Guests.updateMany({},[{$set:{city:{$let:{vars:{c:{$trim:{input:{$ifNull:["$city",""]}}}},in:{$cond:[{$eq:["$$c",""]},"Unknown","$$c"]}}},email:{$toLower:"$email"}}}]));
printjson(d.Bookings.updateMany({},[{$set:{booking_channel:{$switch:{branches:[{case:{$eq:[{$toLower:{$trim:{input:"$booking_channel"}}},"direct"]},then:"Direct"}],default:"$booking_channel"}}}}]));
printjson(d.Reviews.updateMany({rating:{$ne:null,$nin:[1,2,3,4,5]}},{$set:{rating:null}}));

})();
