# Changelog

Changes to this repository: the SDK, the skill and the specs. The standard keeps its own changelog in `standard/CHANGELOG.md`, versioned separately. Entries are grouped as Added, Changed, Fixed and Removed.

## Unreleased

### Added

- Standard 0.2.0: three packs, Marketing, Accounting and Orders, with fourteen models, their extensions, default policies, fixtures and test vectors. Details in `standard/CHANGELOG.md`.
- Standard 0.7.1: the skill and the User model say how sign-in keeps and honours the User record. Details in `standard/CHANGELOG.md`.
- Standard 0.7.0: a Ticket's requester and the contact on a Consent, an AudienceMember and an Enrollment may be a User as well as a Person. Details in `standard/CHANGELOG.md`.
- Standard 0.6.0: a User model in core, an account in the product a company sells, usable on its own as that product's users table. Details in `standard/CHANGELOG.md`.
- Standard 0.5.0: the Customer takes Stripe's shape, with its own name, email and addresses and an optional link to a Person or Organization. Details in `standard/CHANGELOG.md`.
- Standard 0.4.0: the billing models checked against Stripe's objects. Guest payments, processor fees, credit applied to an invoice, subscription discounts and quotes now fit, and the skill has a table for copying data in from Stripe. Details in `standard/CHANGELOG.md`.
- Standard 0.3.0: a Customer model in core. Orders, Invoices, Subscriptions, Payments and Tickets name a Customer, which points at one Person or one Organization; a bill names its `supplier`. `counterparty` is gone. The skill and the SDK types follow. Details in `standard/CHANGELOG.md`.
- Standard 0.2.1: corrections to those packs that remove overlap with the models already there. An Order's buyer is a Person or an Organization, with no copy of their name or email on the Order; Campaign and Consent use Message's channels; a receipt is a File about its Expense. Details in `standard/CHANGELOG.md`.
- Standard 0.1.0: twenty-seven models in six groups, the value types, eight extension packs (crm, billing, catalog, support, messaging, work, calendar, org), default policies for every pack, the CSV importer manifest, and the conformance fixtures and test vectors. Details in `standard/CHANGELOG.md`.
- Specs in `docs/spec/`: the meta-schema, the query grammar, and policies and shares.
- `@postware/sdk`, the typed TypeScript client.
- The agent skill in `skill/SKILL.md`, one self-contained guide for any assistant or agent.
- `CONTRIBUTING.md` with the contribution flow, the DCO sign-off and the contributor licence terms; the RFC process in `rfcs/`.
