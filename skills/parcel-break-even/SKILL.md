---
name: parcel-break-even
description: Compare two flat per-parcel shipping offers for a single billing month. Use when a user provides shipping volume, unit rates, monthly minimum spends, and fixed fees and asks when the cheaper carrier switches. Supports Chinese quick estimates for 快递单价、月保底、件数临界点.
---

Use only the seven numeric inputs supplied by the user. Ask for missing terms, including whether the quoted minimum is a spending floor or an additional fee. Do not ask for individual shipment details, customer records or addresses.

A plan is eligible only if its monthly cost equals the larger of its piece total and its monthly minimum, plus a fixed fee outside that minimum. Unit prices include all per-piece charges. Different weight bands, mixed routes, volume discounts, minimum piece counts and returns are outside this method.

From this skill directory, run the local Python 3.10+ script with seven arguments in this order.

```sh
python -B -X utf8 scripts/compare.py 120 4.20 0 20 3.60 600 0
```

The inputs mean monthly count, A unit/minimum/fixed, then B unit/minimum/fixed. State the assumed units, totals, any shortfall, and every integer volume interval from 1 to 50,000 where the result changes or ties. Never treat an estimate as a carrier quote. The example gives A 524 and B 600 at 120 parcels, with B taking the lead at 139 parcels.

The script does not open files or use network access. It does not sign a contract or purchase shipping.
