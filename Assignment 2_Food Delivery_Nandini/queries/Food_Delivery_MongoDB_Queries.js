// Food Delivery Assignment 2 — MongoDB queries
// Database: Food_Delivery_Assignment | Collection: Food_Delivery_Assignment
// Run in mongosh after importing Original_Food_Delivery_Dataset.csv.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');

// 1. Total records
print('Total documents:', c.countDocuments({}));

// 2. Orders by delivery status
c.aggregate([
  {$group: {_id: '$status', total_orders: {$sum: 1}}},
  {$sort: {total_orders: -1}}
]).forEach(printjson);

// 3. Missing mandatory values (core identifying / analysis fields)
c.countDocuments({$or:[
  {order_id: {$exists:false}}, {order_id:null}, {order_id:''},
  {city: {$exists:false}}, {city:null}, {city:''},
  {order_value_inr: {$exists:false}}, {order_value_inr:null},
  {status: {$exists:false}}, {status:null}, {status:''}
]});

// 4. Missing delivery time and rating by status (expected to be null for cancelled orders)
c.aggregate([
  {$group:{_id:'$status', total_orders:{$sum:1},
    missing_delivery_time:{$sum:{$cond:[{$in:[{$type:'$delivery_minutes'},['missing','null']]},1,0]}},
    missing_customer_rating:{$sum:{$cond:[{$in:[{$type:'$customer_rating'},['missing','null']]},1,0]}}}},
  {$sort:{_id:1}}
]).forEach(printjson);

// 5. Duplicate order IDs
c.aggregate([
  {$group:{_id:'$order_id', n:{$sum:1}}},
  {$match:{n:{$gt:1}}}
]).forEach(printjson);

// 6. Invalid delivery times among delivered orders
c.aggregate([
  {$match:{status:'Delivered'}},
  {$group:{_id:'$status', total_orders:{$sum:1},
    missing_delivery_time:{$sum:{$cond:[{$in:[{$type:'$delivery_minutes'},['missing','null']]},1,0]}},
    invalid_delivery_time:{$sum:{$cond:[{$or:[{$lt:['$delivery_minutes',0]},{$not:[{$isNumber:'$delivery_minutes'}]}]},1,0]}}}}
]).forEach(printjson);

// 7. Delivery performance by city — delivered orders only
c.aggregate([
  {$match:{status:'Delivered'}},
  {$group:{_id:'$city', total_delivered_orders:{$sum:1},
    average_delivery_time:{$avg:'$delivery_minutes'},
    average_promised_time:{$avg:'$promised_minutes'},
    on_time_orders:{$sum:{$cond:[{$lte:['$delivery_minutes','$promised_minutes']},1,0]}},
    late_orders:{$sum:{$cond:[{$gt:['$delivery_minutes','$promised_minutes']},1,0]}}}},
  {$addFields:{on_time_delivery_rate:{$multiply:[{$divide:['$on_time_orders','$total_delivered_orders']},100]}}},
  {$sort:{on_time_delivery_rate:-1}}
]).forEach(printjson);

// 8. Cancellation reason analysis
c.aggregate([
  {$match:{status:'Cancelled'}},
  {$group:{_id:'$cancellation_reason', total_cancelled_orders:{$sum:1},
    total_cancelled_order_value:{$sum:'$order_value_inr'},
    average_order_value:{$avg:'$order_value_inr'}}},
  {$sort:{total_cancelled_orders:-1}}
]).forEach(printjson);

// 9. Cancellation analysis by city
c.aggregate([
  {$group:{_id:'$city', total_orders:{$sum:1},
    cancelled_orders:{$sum:{$cond:[{$eq:['$status','Cancelled']},1,0]}},
    delivered_orders:{$sum:{$cond:[{$eq:['$status','Delivered']},1,0]}},
    cancelled_order_value:{$sum:{$cond:[{$eq:['$status','Cancelled']},'$order_value_inr',0]}}}},
  {$addFields:{cancellation_rate:{$multiply:[{$divide:['$cancelled_orders','$total_orders']},100]}}},
  {$sort:{cancellation_rate:-1}}
]).forEach(printjson);

// 10. Average customer rating by cuisine — delivered orders only
c.aggregate([
  {$match:{status:'Delivered'}},
  {$group:{_id:'$cuisine', delivered_orders:{$sum:1}, average_customer_rating:{$avg:'$customer_rating'}}},
  {$sort:{average_customer_rating:-1}}
]).forEach(printjson);

// 11. Orders by payment method
c.aggregate([
  {$group:{_id:'$payment_method', total_orders:{$sum:1}}},
  {$sort:{total_orders:-1}}
]).forEach(printjson);
