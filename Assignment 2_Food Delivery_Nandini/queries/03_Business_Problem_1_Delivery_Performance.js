// BP1: delivery performance by city; delivered orders only.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');
c.aggregate([{$match:{status:'Delivered'}},{$group:{_id:'$city',total_delivered_orders:{$sum:1},average_delivery_time:{$avg:'$delivery_minutes'},average_promised_time:{$avg:'$promised_minutes'},on_time_orders:{$sum:{$cond:[{$lte:['$delivery_minutes','$promised_minutes']},1,0]}},late_orders:{$sum:{$cond:[{$gt:['$delivery_minutes','$promised_minutes']},1,0]}}}},{$addFields:{on_time_delivery_rate:{$multiply:[{$divide:['$on_time_orders','$total_delivered_orders']},100]}}},{$sort:{on_time_delivery_rate:-1}}]).forEach(printjson);
