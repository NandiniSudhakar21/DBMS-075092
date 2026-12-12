// BP2: cancellation reasons and city cancellation rates.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');
print('Cancellation reasons:');
c.aggregate([{$match:{status:'Cancelled'}},{$group:{_id:'$cancellation_reason',total_cancelled_orders:{$sum:1},total_cancelled_order_value:{$sum:'$order_value_inr'},average_order_value:{$avg:'$order_value_inr'}}},{$sort:{total_cancelled_orders:-1}}]).forEach(printjson);
print('Cancellation by city:');
c.aggregate([{$group:{_id:'$city',total_orders:{$sum:1},cancelled_orders:{$sum:{$cond:[{$eq:['$status','Cancelled']},1,0]}},delivered_orders:{$sum:{$cond:[{$eq:['$status','Delivered']},1,0]}},cancelled_order_value:{$sum:{$cond:[{$eq:['$status','Cancelled']},'$order_value_inr',0]}}}}},{$addFields:{cancellation_rate:{$multiply:[{$divide:['$cancelled_orders','$total_orders']},100]}}},{$sort:{cancellation_rate:-1}}]).forEach(printjson);
