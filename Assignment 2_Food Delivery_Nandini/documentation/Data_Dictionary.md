# Data Dictionary

The dataset contains one row per food-delivery order (800 rows, 11 columns).

| Field | Meaning | Expected type in analysis | Null handling |
|---|---|---|---|
| `order_id` | Unique order identifier | String | Required; no missing values observed |
| `order_date` | Date the order was placed | Date | Required; normalized to YYYY-MM-DD in cleaned CSV |
| `city` | Delivery city | String/category | Required |
| `cuisine` | Cuisine category | String/category | Required |
| `order_value_inr` | Order value in Indian rupees | Numeric | Required; retained as numeric |
| `status` | Delivered or Cancelled | String/category | Required |
| `promised_minutes` | Promised delivery duration | Integer | Required |
| `delivery_minutes` | Actual delivery duration | Numeric | Not applicable for cancelled orders; retained as blank/null |
| `payment_method` | Payment channel | String/category | Required |
| `customer_rating` | Customer rating | Numeric | Not applicable for cancelled orders; retained as blank/null |
| `cancellation_reason` | Recorded reason for cancellation | String/category | Not applicable for delivered orders; retained as blank/null |

**Important:** A blank value is not automatically a data error. For cancelled orders, actual delivery duration and customer rating are not applicable. For delivered orders, cancellation reason is not applicable. These values were not replaced with zero or fabricated categories.
