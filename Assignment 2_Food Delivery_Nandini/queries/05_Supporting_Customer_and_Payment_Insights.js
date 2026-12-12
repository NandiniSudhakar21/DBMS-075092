// Supporting analysis: average delivered-order rating by cuisine and order count by payment method.
use('Food_Delivery_Assignment');
const c = db.getCollection('Food_Delivery_Assignment');
print('Average customer rating by cuisine (delivered only):');
c.aggregate([{$match:{status:'Delivered'}},{$group:{_id:'$cuisine',delivered_orders:{$sum:1},average_customer_rating:{$avg:'$customer_rating'}}},{$sort:{average_customer_rating:-1}}]).forEach(printjson);
print('Orders by payment method:');
c.aggregate([{$group:{_id:'$payment_method',total_orders:{$sum:1}}},{$sort:{total_orders:-1}}]).forEach(printjson);
