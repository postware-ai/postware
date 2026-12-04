# Changelog: the standard

Every change to `standard/`, by standard version. Each model carries its own major in its URN (`@1`); the standard's version covers the whole set and the packs are versioned with it. Minor versions are additive; a major is a new URN version introduced by an RFC that states how records move (there is no migrations folder).

## 0.7.4 - 2026-12-04

### Changed

- Deal says that `pipeline` and `stage` may be left out on create, in its agent context and in the two fields' descriptions: the workspace's default pipeline and its first open stage are used, and a workspace with no pipeline is given one named Sales. An assistant reading only the schema saw two required fields and set up a pipeline it did not need. The fields are still required of a stored Deal.
- The generated tool definitions say what each record tool returns: `record_get`, `record_create`, `record_update` and `record_upsert` answer `{data, id, revision}`, the record under `data` with its id and revision repeated beside it. `include` says which fields it takes.
- `schema_describe` takes `models`, a list of model names, and describes them in one call as `{schemas: [...]}`.
- `idempotency_key` says that a call that was refused does not use the key up. No model changed shape.

## 0.7.3 - 2026-12-04

### Changed

- `schema_describe` in the generated tool definitions takes `guide: true`, which returns the complete agent guide as Markdown, and its answer with no arguments carries a short guide beside the list of models. An assistant that has only the connection can now get the guide without the skill being installed. No model changed.

## 0.7.2 - 2026-12-03

### Changed

- The generated tool definitions (`dist/mcp-tools.json`) say what field names do not: `record_create` names the shapes of a reference, money, a status, a person's name and an external id, and tells the caller to copy the model's example record. `schema_describe` with `detail: "summary"` now keeps the example and leaves out only the JSON Schema. No model changed.

## 0.7.1 - 2026-12-02

### Changed

- `user`: the guidance now says what a workspace's own sign-in does with the record. The first sign-in creates the User, or links and activates the one holding that email with status `invited`; each sign-in stamps `last_sign_in_at`; a `suspended` or `deactivated` User is refused, with the tokens already issued. No field changed.

## 0.7.0 - 2026-12-02

Support and marketing no longer need a Person. A team that keeps Users and nothing else about people can raise Tickets for them, put them in Audiences and record their Consent.

### Changed

- `ticket.requester` is a Person or a User.
- `consent.person`, `audience_member.person` and `enrollment.person` are now `contact`, a Person or a User. The identity rules follow: `(contact, channel, audience)` for a Consent and `(audience, contact)` for an AudienceMember.
- A Message's or an Event's participant (`from`, `to` and the rest) may be a User.
- The support and marketing policies let an end user reach the Tickets and Consents of a User linked to its Person, as well as its own.

## 0.6.0 - 2026-12-02

### Added

- `user`, in core: an account in the product a company sells, so the record can be that product's own users table. It has `username`, `email`, `email_verified`, `phone`, `name`, `picture`, a `status` (`invited`, `active`, `suspended`, `deactivated`), `roles`, `signed_up_at`, `last_sign_in_at`, `last_seen_at`, `locale` and `timezone`. The field set follows what the sign-in providers a SaaS team already uses keep on a user (Clerk, Auth0, WorkOS, Supabase, Firebase), the SCIM core User schema and the OpenID Connect standard claims.
- A User stands on its own. It needs only a username, an email, a phone or an identifier, and its links to a Customer (who pays), an Organization (the company they use the product for) and a Person (the same human as a contact) are all optional.
- `username` and `email` are each unique among Users and stored in lower case; the identity rules are `[identifiers]`, `[username]` and `[email]`, so an upsert on sign-up never makes a second User.
- A User holds no password or other credential. Those stay with whatever signs people in, and that system's id for the user goes in `identifiers`.
- A default policy: an end user reads the User linked to its own Person.

### Not done

- Belonging to several accounts with a role in each is one `customer` link and one list of `roles` for now; there is no membership record.
- A Ticket's requester and a Consent's, AudienceMember's and Enrollment's person are still a Person, so those models cannot yet be used with Users alone. (Changed in 0.7.0.)

## 0.5.0 - 2026-12-02

The Customer takes Stripe's shape. In 0.3.0 it held no name and had to point at exactly one Person or Organization, which Stripe's customer does not: a Stripe customer is a name and an email with nothing saying whether it is a person or a company, so every copy was a guess, a customer with only an email needed an invented name, and two customers for one company (one per currency, say) collapsed into one.

### Changed

- `customer` has its own `name`, `email`, `phone`, `bill_to` and `ship_to`: the name and addresses bills go to. Billing reads the Customer; everything else reads the Person or Organization.
- `customer.person` and `customer.organization` are optional links, and both may be set. A Customer needs only something to know it by: a name, an email, a number, an identifier or a link.
- A Person or Organization may have several Customers. The identity rules are `[identifiers]` and `[number]`; `[organization]` and `[person]` are gone, and there is no match on name or email.
- `Address.lines` is optional, so an address that is only a postal code and a country can be kept.
- The CSV mapping for an invoice report links the customer by name, `customer@customer.name`. The two-step link added in 0.3.0 is gone.

## 0.4.0 - 2026-12-02

A review of the billing models against Stripe's API, object by object, since most businesses that use this standard already bill through Stripe. Each change below is something a real Stripe record would otherwise have been refused for, or would have had to invent a value for. The models still stay at `@1` while the standard is before 1.0.

### Added

- `payment.fee`: what the processor kept. Amount minus fee is what is paid out, which is how a payout is matched to its Payments.
- `invoice.amount_credited`: customer credit and credit notes applied without a Payment. `amount_due` is now total minus amount_credited minus amount_paid, which is Stripe's `amount_remaining`.
- `subscription.discounts[]`, `subscription.cancelled_at`, and on each item a `key` (the provider's item id) and its own `current_period`.
- `order.expires_at` and `order.lines[].price`, so a quote can say how long it stands and a recurring line keeps its interval.
- `organization.emails`: shared addresses such as billing@. A company's billing email had no home.

### Changed

- A Payment may name neither a customer nor a supplier: Stripe's `customer` is empty on a guest checkout. What it does name still has to agree with `direction`.
- `customer.tax_exempt` is Stripe's `none`, `exempt`, `reverse`, not a yes or no: reverse charge has to be printed on the invoice.
- `price`: identity is its identifiers only. A Price is replaced, not edited, and the replacement usually has the same product and name. `amount` is optional, for a tiered price or one the buyer chooses, and `tax_inclusive` is optional with no default, for Stripe's `unspecified`.
- `tax_rate`: identity is its identifiers only. Two rates called VAT are two rates.
- `order.placed_at` is required once an order leaves draft, not before: a quote has none.
- `invoice`: paid with no Payment is right when nothing was left to collect, and `due_at` may be absent on an invoice that is charged automatically.
- `ticket.channel` takes the same values as `message.channel`.
- Guidance: the status words Stripe uses for subscriptions, payments and quotes, and which category each one is.

### Not done

- Credit notes and disputes have no model. An invoice line still takes one tax rate.

## 0.3.0 - 2026-12-02

A Customer model, and every record that names who you sell to now points at it. Before this an Order named a Person or an Organization in `customer`, an Invoice named one in `counterparty`, and a Ticket named an Organization in `organization`: three names and two shapes for one idea. The standard is before 1.0 and nothing depends on it yet, so the models change in place and stay at `@1`.

### Added

- `customer`, in core: someone you sell to. It points at exactly one Organization or one Person and holds what is true of the account and not of the party: `number`, `currency`, `terms`, `tax_exempt`, and another system's customer id in `identifiers`. It has no name, email or address of its own; those stay on the Person or Organization. One party has one Customer: the identity rules are `[organization]`, `[person]`, `[number]` and `[identifiers]`.
- A default policy: an end user reads the Customer that is its own Person or an Organization it is affiliated with.
- The CSV mapping takes a second link, `customer@customer.organization@organization.name`: the cell names an Organization, and the reference is to the Customer for it. Both are created when missing.

### Changed

- `invoice`, `payment`, `subscription`: `counterparty` is gone. A receivable names a Customer in `customer`; a payable names an Organization or a Person in `supplier`. Exactly one is set, and it has to agree with `direction`. An Invoice's identity rule `(direction, counterparty, number)` is now `(customer, number)` and `(supplier, number)`.
- `order.customer` is a Customer. For a guest who gave an email, upsert the Person, then the Customer for that Person.
- `ticket.organization` is `ticket.customer`, a Customer. `requester` is still the Person you reply to.
- `expense.lines[].customer`, who a cost is charged on to, is a Customer.
- The billing and orders policies follow the Customer to its Person or Organization.
- `deal` still points at an Organization and the people involved: a prospect is not a Customer until the Deal is won or the first Order or Invoice is raised. The relationship "customer" is no longer a tag on the Organization.

## 0.2.1 - 2026-12-02

Corrections to the packs added in 0.2.0, made the same day and before anything depended on them, so they are changes to the models as published and not new majors. Each removes a second way of saying something the standard already had one way to say.

### Changed

- `order`: the buyer is the `customer`, a Person or an Organization, and nothing else. `customer_name`, `email` and `phone` are gone: a guest who gave an email is a Person, and a sale with no known buyer has no customer. `billing_address` and `shipping_address` are `bill_to` and `ship_to`, the name Invoice already used.
- One channel vocabulary. `campaign.channel` and `consent.channel` take the values of `message.channel`, which gains `push`. `whatsapp` is not a value: WhatsApp is `chat`, as Slack is.
- `expense.receipts` is gone. A receipt is a File whose `about` holds the Expense, as a supplier's PDF is a File about an Invoice.
- `ext.marketing.acquisition` is gone. Where a person came from is `ext.crm.source`, as before, and the rest of the first touch is the new `ext.crm.source_detail` (`medium`, `campaign`, `referrer`).
- Rules stated in the models: a list from another tool is an Audience with AudienceMembers, never a tag; a quote is an Order with status draft; an Order is the agreement to buy and an Invoice the demand for payment; the ledger is JournalEntries and nothing else, one entry about each document; a purchase is an Expense or a payable Invoice, never both; stock is StockLevel records, never a field on Product.

## 0.2.0 - 2026-12-02

Three packs and fourteen models, all at major version 1, which brings the standard to forty-one models in nine groups. Everything here is additive: no model, field, enum value or identity rule of 0.1.0 changed. The field sets follow the same method as 0.1.0, from model research of 2 December 2026 into the leading products, the unified-API common models and the open vocabularies of each area: a field is core when the leading products agree on it and a small business needs it on day one; everything else is a declared extension.

### Added

- **Marketing pack** (6): `audience` (`urn:postware:marketing:audience`), `audience_member` (`urn:postware:marketing:audience_member`), `consent` (`urn:postware:marketing:consent`), `campaign` (`urn:postware:marketing:campaign`), `sequence` (`urn:postware:marketing:sequence`), `enrollment` (`urn:postware:marketing:enrollment`). Membership and permission are separate records, because the products read disagree on where an opt-in lives: an `audience_member` says who is in a group, a `consent` says whether a Person may be contacted on a channel, for everything or for one Audience. An unsubscribe, a hard bounce and a spam complaint are all Consents. A Campaign is one send; a container of sends is a Campaign of kind `group`; each recipient's copy is a Message about the Campaign, and a reply is an inbound Message. There is no engagement model and no form model: opens and clicks are extensions on Message, and no product read exposes a form submission as a record.
- **Accounting pack** (4): `account` (`urn:postware:accounting:account`), `journal_entry` (`urn:postware:accounting:journal_entry`), `expense` (`urn:postware:accounting:expense`), `bank_transaction` (`urn:postware:accounting:bank_transaction`). A supplier's bill stays a payable Invoice and paying it stays a payable Payment, as in 0.1.0. A JournalEntry line carries an Account, a side (`debit` or `credit`) and a positive amount; a posted entry must balance in one currency. An Account's balance is never stored. A BankTransaction is the bank's own line, matched to the Payment, Expense or JournalEntry that explains it.
- **Orders pack** (4): `order` (`urn:postware:orders:order`), `fulfillment` (`urn:postware:orders:fulfillment`), `order_return` (`urn:postware:orders:order_return`), `stock_level` (`urn:postware:orders:stock_level`). An Order has three statuses, its own, payment and fulfillment, because the products that normalise the others all keep them apart. Lines snapshot the description, sku and price, and carry a key that Fulfillment and Return lines point at. A refund is a Payment of kind `refund`; a Return is the goods. Stock is a record per Product per location, never a count on the Product, and a variant is a Product of its own.
- **Fields on existing models**, all optional: `invoice.lines[].account` (the ledger Account a line is booked to), `payment.account` (the Account the money arrived in or left) and `payment.about` (what the money was for when it is not an Invoice: the Order paid, the Return refunded).
- **Events**: `consent.subscribed`, `consent.unsubscribed`, `consent.suppressed`, `campaign.scheduled`, `campaign.sent`, `enrollment.finished`, `enrollment.exited`, `journal_entry.posted`, `journal_entry.voided`, `bank_transaction.matched`, `order.completed`, `order.cancelled`, `order.paid`, `order.fulfilled`, `fulfillment.shipped`, `fulfillment.delivered`, `order_return.received`. `order.paid` and `order.fulfilled` are declared on `payment_status` and `fulfillment_status`: an event may follow any enum field, not only the status.
- **Extension packs** (`extensions/`): `marketing` (`opened_at`, `clicked_at`, `bounce` on message; `purpose` on consent; `current_step` on enrollment), `accounting` (`currency` on account; `exchange_rate` on journal_entry and expense; `merchant` on expense; `approval_status` on expense and invoice; `reverses` on journal_entry; `income_account`, `expense_account`, `purchase_cost` on product), `orders` (`channel`, `fees`, `cancel_reason`, `po_number` on order; `delivered_at` on fulfillment; `reserved`, `incoming` on stock_level), and in `catalog`, `parent` and `options` on product for variants.
- **Default policies** (`policies/`): marketing (an end user reads its own Consents and changes whether it is subscribed, and nothing else about them), orders (an end user reads the Orders it or an affiliated Organization is the customer of, and their Fulfillments and Returns); accounting ships none.
- **Identifier system** `bank:fitid`: the bank's own id of a statement line.
- **Conformance**: fixtures for the three packs and test vectors for validation, identity, status, policy and round trip. Three detail codes join the list in `conformance/README.md`: `total_mismatch`, `currency_mismatch` and `not_positive`.
- **Reserved tag namespaces**: `marketing`, `accounting` and `orders`, as for every pack.

### Changed

- An upsert that leaves out a field with a default now matches on the default. An identity rule that names such a field (`invoice.direction`, `stock_level.location`) used to find nothing, and the write then failed as a duplicate of the record it should have matched.

## 0.1.0 - 2026-11-06

The first published version: twenty-seven models in six groups, all at major version 1. The field sets follow the model research of 6 November 2026 (vendor APIs, unified-API models and open vocabularies, in `research/models/` of the proposal repository): a field is core when the leading products agree on it and a small business needs it on day one; everything else is a declared extension.

### Changed (9 November 2026)

- `importers/csv.yaml`: `dry_run` defaults to true, matching the `import_run` tool; a write asks for `dry_run: false`.
- `models/billing/invoice.yaml`: a line's `amount` is described as the total as billed; it is not checked against quantity and unit price.

### Changed (6 November 2026, after the first build)

- `models/system/workspace.yaml`: the description no longer names the storage engine; where a workspace lives is the host's business, not the standard's.
- `dist/reference/`: the reference is generated per page: one file per model at each major version, one per pack, and `index.json`.
- `extensions/billing/usage_based.yaml`: the description says what the field means and nothing about future work.
- `policies/core.yaml`: the end user's comment policy lists `author` among its fields, so the Note it is allowed to create can be created (Note requires `author`).
- `models/system/share.yaml` and `models/content/collection.yaml`: publishing is the Content pack's public policy, not a Share record; `public: true` on a Collection makes its published Documents publicly readable. Comment on a Share is granted to email grantees only, because a Note has an author.
- `importers/csv.yaml`: `mapping.identity` is `none` (create every row) or `identity` (upsert by every identity rule); the earlier `email`, `domain`, `identifiers` and named-rule values are gone. Every written record carries `source = {system, external_id, import_run, imported_at, payload}` and the tag `sys:imported`; a dry run saves nothing and returns the would-be ImportRun without an id; `name.full` is derived from the name parts when absent.
- Reserved tag namespaces are enforced: `sys:` and the packs' names are the server's; a write that would create a tag there answers `reserved_namespace`.

### Added

- **Value types** (`types.yaml`): `Identifier`, `Name`, `ContactPoint` (labels work, home, mobile, fax, billing, other), `Address` (kinds billing, shipping, mailing, home, work, other), `Money`, `Period`, `Status`, `Affiliation`, `Recurrence`, `Scope`, `Grantee`, `SEO`, `Participant` (a sender, recipient, organizer or attendee: `ref`, `name`, `address`, `role`, `status`).
- **System** (7): `workspace` (`urn:postware:system:workspace`), `member` (`urn:postware:system:member`), `identity` (`urn:postware:system:identity`), `policy` (`urn:postware:system:policy`), `share` (`urn:postware:system:share`), `tag` (`urn:postware:system:tag`), `import_run` (`urn:postware:system:import_run`). Workspace, Member, Identity and Share carry a `Status`; the hosting concerns of a Workspace are the `cloud` extension pack.
- **Core** (10): `person` (`urn:postware:core:person`), `organization` (`urn:postware:core:organization`), `team` (`urn:postware:core:team`), `project` (`urn:postware:core:project`), `task` (`urn:postware:core:task`), `event` (`urn:postware:core:event`), `note` (`urn:postware:core:note`), `message` (`urn:postware:core:message`), `file` (`urn:postware:core:file`), `product` (`urn:postware:core:product`).
- **CRM pack** (2): `pipeline` (`urn:postware:crm:pipeline`), `deal` (`urn:postware:crm:deal`).
- **Billing pack** (5): `price` (`urn:postware:billing:price`), `subscription` (`urn:postware:billing:subscription`), `invoice` (`urn:postware:billing:invoice`), `payment` (`urn:postware:billing:payment`), `tax_rate` (`urn:postware:billing:tax_rate`). One Invoice and one Payment model carry both ledger sides through `direction: receivable | payable`; refunds are Payments of `kind: refund`.
- **Support pack** (1): `ticket` (`urn:postware:support:ticket`); the conversation is Messages about the ticket, internal notes are Notes about it.
- **Content pack** (2): `collection` (`urn:postware:content:collection`), `document` (`urn:postware:content:document`); scheduling is a future `published_at`.
- **Events**: `invoice.paid`, `deal.won`, `ticket.solved`, `subscription.cancelled`, `document.published`, in addition to `<model>.created`, `.updated` and `.deleted` on every model.
- **Extension packs** (`extensions/`): `crm` (`lifecycle_stage` on person and organization, `source`, `deal_source`, `won_reason`, `lost_reason`, `line_items`, `industry`, `employees`, `annual_revenue`), `billing` (`usage_based`, `tiers`, `trial_days` on price; `exchange_rate` on invoice; `tax_kind`, `jurisdiction` on tax_rate; `legal_name` on organization), `catalog` (`image` on product), `support` (`kind`, `first_responded_at`, `satisfaction`, `cc`, `parent` on ticket), `messaging` (`received_at`, `references` on message), `work` (`start`, `estimate`, `rank`, `recurrence` on task), `calendar` (`exdates`, `rdates`, `recurrence_id`, `reminders`, `visibility`, `transparency` on event), `org` (`kind`, `parent`, `lead` on team).
- **Default policies** (`policies/`): core (an end user reads and updates its own Person, reads its own Notes, comments on its own Person), billing (an end user reads the Invoices, Subscriptions and Payments it or an affiliated Organization is the counterparty of), support (an end user reads and creates its own Tickets, reads the Messages and shared Notes about them, sends Messages about them), content (the public reads published Documents whose `published_at` has passed in public Collections, and the public Collections themselves); crm ships none.
- **Importer manifest** `importers/csv.yaml`: the CSV mapping object with two example mappings.
- **Conformance**: fixtures per pack (`conformance/fixtures/`) and test vectors (`conformance/tests/`) for validation, identity, status, policy and round trip; formats in `conformance/README.md`.
- **Tag grammar**: `[namespace:]segment(/segment)*`, segments `[a-z0-9][a-z0-9_-]{0,63}`, at most 255 characters, compared case-insensitively; colours `#RRGGBB`.
