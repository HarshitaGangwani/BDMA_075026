// Run from extracted package root using mongosh. Refuses to overwrite existing collections.
const d=db.getSiblingDB("Hotel_Data");
const names=["Guests","Rooms","Bookings","Payments","Reviews"];
if(names.some(n=>d.getCollectionNames().includes(n))) throw Error("Target collections already exist; use Compass imports OR this script, not both.");
for(const n of names){d.createCollection(n);const rows=EJSON.parse(require("fs").readFileSync("data/raw/"+n+".json","utf8"));d.getCollection(n).insertMany(rows);}
