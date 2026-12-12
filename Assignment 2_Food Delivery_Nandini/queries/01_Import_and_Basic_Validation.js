// Run after importing the CSV into the stated database and collection.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');
print('Total documents:', c.countDocuments({}));
c.aggregate([{$group:{_id:'$status',total_orders:{$sum:1}}},{$sort:{total_orders:-1}}]).forEach(printjson);
