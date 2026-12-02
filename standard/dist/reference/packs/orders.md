# Orders

Orders, the fulfillments that deliver them, returns and stock levels.

Packs are versioned with the standard, currently 0.2.0. Each model below has its own version.

## Models

| Model | Version | Description |
|---|---|---|
| [Fulfillment](../models/fulfillment) | v1 | One delivery of some or all of an Order's lines: a shipment with a carrier and a tracking number, a pickup, a local delivery or a digital delivery. |
| [Order](../models/order) | v1 | A customer's purchase: what was bought, at what price, where it goes, and how far along it is. |
| [Return](../models/order_return) | v1 | Goods coming back from an Order: which lines, how many, why, and how far the return has got. |
| [Stock level](../models/stock_level) | v1 | How many of one Product are on hand at one location. |

## Extensions

Fields this pack adds to other models.

### [Fulfillment](../models/fulfillment)

| Extension | Type | Notes |
|---|---|---|
| `ext.orders.delivered_at` | datetime | When the carrier or the customer confirmed delivery. |

### [Order](../models/order)

| Extension | Type | Notes |
|---|---|---|
| `ext.orders.cancel_reason` | string | Why a cancelled Order was cancelled, in the source's own words. |
| `ext.orders.channel` | string | Where the Order was placed: the shop, marketplace or point of sale, as a short stable name (web, pos, amazon). |
| `ext.orders.fees` | object | Charges that are neither a line nor shipping: an object { fees: [ { name, amount { amount, currency } } ] } for handling, gift wrap, duties, tips and service charges. They are part of total. |
| `ext.orders.po_number` | string | The buyer's purchase order number on a business order. |

### [Stock level](../models/stock_level)

| Extension | Type | Notes |
|---|---|---|
| `ext.orders.incoming` | decimal | Units ordered from a supplier or in transit that are not on hand yet. |
| `ext.orders.reserved` | decimal | Units on hand that are already promised to Orders not yet shipped. Available to sell is quantity minus this. |
