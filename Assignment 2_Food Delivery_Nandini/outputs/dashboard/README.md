# MongoDB Atlas Charts Dashboard Guide

The submitted dashboard evidence is in `Dashboard_Charts.pdf`. Individual page captures are included as `Dashboard_Page_1.png` through `Dashboard_Page_5.png`; the final page contains the two supplementary charts (average customer rating by cuisine and orders by payment method).

## Six charts
1. Orders by Delivery Status — category `status`; count of `order_id`.
2. Average Delivery Time by City — category `city`; mean of `delivery_minutes`; filter `status = Delivered`.
3. Total Orders by City — category `city`; count of `order_id`.
4. Orders by Cancellation Reason — category `cancellation_reason`; count of `order_id`; filter `status = Cancelled`.
5. Average Customer Rating by Cuisine — category `cuisine`; mean of `customer_rating`; filter `status = Delivered`.
6. Orders by Payment Method — donut chart; category `payment_method`; count of `order_id`.

## Interpretation checks
- Use Mean, not Sum, for average delivery time and average customer rating.
- Filter cancelled orders for cancellation-reason analysis.
- Null delivery time and rating values belong to cancelled orders and should not be treated as zero.
