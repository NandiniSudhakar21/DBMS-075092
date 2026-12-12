// Required-field, duplicate-ID, missing-by-status and delivered-time checks.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');
print('Missing required core fields:');
print(c.countDocuments({$or:[{order_id:{$exists:false}},{order_id:null},{order_id:''},{city:{$exists:false}},{city:null},{city:''},{order_value_inr:{$exists:false}},{order_value_inr:null},{status:{$exists:false}},{status:null},{status:''}]}));
print('Missing delivery time and rating by status:');
c.aggregate([{$group:{_id:'$status',total_orders:{$sum:1},missing_delivery_time:{$sum:{$cond:[{$in:[{$type:'$delivery_minutes'},['missing','null']]},1,0]}},missing_customer_rating:{$sum:{$cond:[{$in:[{$type:'$customer_rating'},['missing','null']]},1,0]}}}},{$sort:{_id:1}}]).forEach(printjson);
print('Duplicate order IDs:');
c.aggregate([{$group:{_id:'$order_id',n:{$sum:1}}},{$match:{n:{$gt:1}}}]).forEach(printjson);
print('Invalid/missing delivery duration among delivered orders:');
c.aggregate([{$match:{status:'Delivered'}},{$group:{_id:'$status',total_orders:{$sum:1},missing_delivery_time:{$sum:{$cond:[{$in:[{$type:'$delivery_minutes'},['missing','null']]},1,0]}},invalid_delivery_time:{$sum:{$cond:[{$or:[{$lt:['$delivery_minutes',0]},{$not:[{$isNumber:'$delivery_minutes'}]}]},1,0]}}}}]).forEach(printjson);
