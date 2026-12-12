#!/usr/bin/env python3
"""Independent CSV validation for the Food Delivery MongoDB Assignment 2."""
import json, pandas as pd
from pathlib import Path
p = Path(__file__).resolve().parents[1] / "dataset" / "Original_Food_Delivery_Dataset.csv"
df = pd.read_csv(p)
out = {
 "total_records": int(len(df)),
 "unique_order_ids": int(df.order_id.nunique()),
 "duplicate_order_ids": int(df.order_id.duplicated().sum()),
 "status_counts": {k:int(v) for k,v in df.status.value_counts().items()},
 "missing_values_by_column": {k:int(v) for k,v in df.isna().sum().items()}
}
deliv = df[df.status.eq("Delivered")].copy()
deliv["on_time"] = deliv.delivery_minutes <= deliv.promised_minutes
out["on_time_delivered"] = int(deliv.on_time.sum())
out["on_time_rate_pct"] = round(float(deliv.on_time.mean()*100),2)
out["city_delivery"] = {}
for city,g in deliv.groupby("city"):
 out["city_delivery"][city] = {
  "delivered_orders": int(len(g)),
  "avg_delivery_minutes": round(float(g.delivery_minutes.mean()),2),
  "on_time_orders": int((g.delivery_minutes <= g.promised_minutes).sum()),
  "on_time_rate_pct": round(float((g.delivery_minutes <= g.promised_minutes).mean()*100),2)
 }
print(json.dumps(out, indent=2))
