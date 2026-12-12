# Business Analysis

## Business Problem 1 — Delivery performance across cities

**Stakeholder:** City operations managers and delivery operations leadership.  
**Decision:** Prioritize city-level operational reviews and determine where rider capacity, restaurant readiness, or promised delivery estimates need investigation.  
**Population:** Orders with `status = Delivered`.  
**Period:** The date range recorded in the supplied dataset (see `Dataset_Description.md`).  
**Metrics:** Delivered order count, average delivery minutes, on-time orders, and on-time delivery rate. On-time means `delivery_minutes <= promised_minutes`.

### Findings
The strongest observed on-time performance is in Pune (77.08%). Bengaluru has the lowest on-time rate (52.55%) and the longest average delivery time (40.01 minutes). Mumbai's on-time rate is 57.05%. See `verified_results.json` for city-level values.

### Recommendation
Prioritize a delivery-time review in Bengaluru, followed by Mumbai. Investigate restaurant preparation readiness, rider availability, route and traffic conditions, and whether promised durations are realistic. These are investigation priorities, not proven causes; the dataset does not contain restaurant, rider, route, or time-of-day fields.

## Business Problem 2 — Understanding cancellations

**Stakeholder:** City operations managers and customer experience / partner operations teams.  
**Decision:** Identify the most frequently recorded cancellation reasons and cities with higher cancellation rates for targeted follow-up.  
**Population:** All orders for city cancellation rates; cancelled orders for reason analysis.  
**Period:** The date range recorded in the supplied dataset.  
**Metrics:** Cancellation count, cancellation rate (cancelled orders divided by all orders in the city), recorded cancellation reason counts, and associated order value.

### Findings
Restaurant delay is the largest recorded cancellation reason (51 orders; 40.48% of cancellations). Rider unavailability accounts for 36 orders (28.57%). Together these reasons account for 69.05% of cancellations. Mumbai and Hyderabad have the highest city cancellation rates (20.74% and 20.38%, respectively).

### Recommendation
Review restaurant preparation and dispatch readiness, especially in Mumbai and Hyderabad, and examine rider allocation processes. Do not interpret the ₹72,500 order value associated with cancelled orders as confirmed revenue loss: the dataset does not identify payment capture, refunds, replacement orders, or recovery.

## Supporting dashboard views
The six charts show order status, average delivery time by city, total orders by city, cancellation reasons, average customer rating by cuisine, and payment-method order counts. For accurate chart interpretation, use Delivered filters for delivery time and rating, and a Cancelled filter for cancellation reason.
