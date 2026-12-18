(() => {
const d=db.getSiblingDB("Hotel_Data");
for(const n of ["Guests","Rooms","Bookings","Payments","Reviews"]) printjson({collection:n,count:d.getCollection(n).countDocuments({})});
printjson({blank_city:d.Guests.countDocuments({city:/^\s*$/}),whitespace_city:d.Guests.countDocuments({city:/^\s|\s$/}),uppercase_email:d.Guests.countDocuments({email:/[A-Z]/}),invalid_channel:d.Bookings.countDocuments({booking_channel:{$nin:["Direct","OTA","Phone"]}}),invalid_rating:d.Reviews.countDocuments({rating:{$ne:null,$nin:[1,2,3,4,5]}}),unknown_rating:d.Reviews.countDocuments({rating:null})});
for(const [c,f,t] of [["Bookings","guest_id","Guests"],["Bookings","room_id","Rooms"],["Payments","booking_id","Bookings"],["Reviews","booking_id","Bookings"]]) printjson({relationship:c+"."+f+" -> "+t,orphans:d.getCollection(c).aggregate([{$lookup:{from:t,localField:f,foreignField:"_id",as:"ref"}},{$match:{ref:{$size:0}}},{$count:"violations"}]).toArray()});
printjson({invalid_stay:d.Bookings.countDocuments({$expr:{$or:[{$lte:["$check_out","$check_in"]},{$ne:["$nights",{$dateDiff:{startDate:"$check_in",endDate:"$check_out",unit:"day"}}]}]}})});

})();
