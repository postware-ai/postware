// Generated from the compiled standard (version 0.7.4). Do not edit.

/** A principal reference on the envelope. */
export interface PrincipalRef {
  kind: "member" | "person" | "share" | "system";
  id?: string;
}

/** A reference to another record. */
export interface Ref<A extends string = string> {
  model: A;
  id: string;
}

/** Provenance of an imported record. */
export interface Source {
  system?: string;
  external_id?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  import_run?: string;
  imported_at?: string;
  payload?: Record<string, unknown>;
  [key: string]: unknown;
}

/** The fields every record carries. */
export interface Envelope {
  id: string;
  model: string;
  workspace?: string | Ref<"workspace">;
  revision: number;
  created_at: string;
  updated_at: string;
  created_by: PrincipalRef;
  updated_by: PrincipalRef;
  owner?: string | null;
  identifiers?: Identifier[];
  tags?: string[];
  ext?: Record<string, Record<string, unknown>>;
  source?: Source;
  deleted_at?: string | null;
}

export type EnvelopeKey = keyof Envelope;

/** Envelope fields a client may set on create. */
export interface InputEnvelope {
  identifiers?: Identifier[];
  tags?: string[];
  ext?: Record<string, Record<string, unknown>>;
  owner?: string | null;
}

/** Envelope paths accepted in every where. */
export type EnvelopeWherePath =
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An external or natural key. `system` is a registered scheme (email, domain, vat:eu, sha256, stripe:customer, postware:workspace). */
export interface Identifier {
  primary?: boolean;
  system: string;
  value: string;
}

export interface Principal {
  id?: string;
  kind: "member" | "person" | "share" | "system";
}

export interface Money {
  amount: string;
  /** ISO 4217 */
  currency: string;
}

/** category is the standard (validated per model); state is the workspace's own label. */
export interface Status<C extends string = string> {
  category: C;
  state?: string;
}

/** A person or address taking part in a message or an event (an RFC 5322 mailbox, a JMAP EmailAddress, an iCalendar ATTENDEE or ORGANIZER). Every field is optional; ref names the Person or Member when one is known, address carries the email, phone number or handle as the channel wrote it. */
export interface Participant {
  /** email address, phone number or handle, as the channel writes it */
  address?: string;
  name?: string;
  ref?: Ref<"person" | "user" | "member">;
  /** events: required, optional or resource (iCalendar ROLE and CUTYPE) */
  role?: string;
  /** events: the participation status (iCalendar PARTSTAT) */
  status?: "accepted" | "declined" | "tentative" | "needs_action";
}

export interface Address {
  /** ISO 3166-1 alpha-2 */
  country: string;
  geo?: { lat: string; lon: string; };
  kind?: "billing" | "shipping" | "mailing" | "home" | "work" | "other";
  /** street lines; absent when only the town, postal code or country is known */
  lines?: string[];
  locality?: string;
  postal_code?: string;
  primary?: boolean;
  region?: string;
}

export interface SEO {
  canonical_url?: string;
  description?: string;
  no_index?: boolean;
  title?: string;
}

export interface Period {
  end?: string;
  start: string;
}

export interface Recurrence {
  /** RFC 5545 RRULE */
  rrule: string;
}

/** One email, phone or URL; used by the emails[], phones[] and urls[] arrays. */
export interface ContactPoint {
  label?: "work" | "home" | "mobile" | "fax" | "billing" | "other";
  primary?: boolean;
  value: string;
  verified_at?: string;
}

/** A person's membership of an organization; the job title lives on the Person. */
export interface Affiliation {
  organization: Ref<"organization">;
  period?: Period;
  primary?: boolean;
  role?: "employee" | "contractor" | "owner" | "contact" | "member" | "other";
}

/** A human name (vCard, FHIR HumanName). */
export interface Name {
  family?: string;
  full: string;
  given?: string;
  middle?: string;
  nickname?: string;
  prefix?: string;
  suffix?: string;
}

export interface Grantee {
  kind: "link" | "email" | "workspace" | "public";
  value?: string;
}

export interface Scope {
  ids?: string[];
  model: string;
  /** a query grammar `where` object */
  where?: Record<string, unknown>;
}

/** One line of the chart of accounts: a bank account, receivables, sales, rent, and so on, in one of the five classes of bookkeeping. JournalEntry lines, Expense lines and Invoice lines point at Accounts. */
export interface Account extends Envelope {
  active: boolean;
  /** revenue is income */
  classification: "asset" | "liability" | "equity" | "income" | "expense";
  /** the account number or short code of the chart, e.g. 1000 or 6100 */
  code?: string;
  description?: string;
  /** the finer type within the classification */
  kind?: "bank" | "credit_card" | "accounts_receivable" | "accounts_payable" | "current_asset" | "fixed_asset" | "other_asset" | "current_liability" | "long_term_liability" | "equity" | "income" | "other_income" | "cost_of_goods_sold" | "expense" | "other_expense";
  name: string;
  /** the Account this is a sub-account of */
  parent?: Ref<"account">;
}

export type AccountInput = Omit<Account, EnvelopeKey> & InputEnvelope;

export type AccountWherePath =
  | "active"
  | "classification"
  | "code"
  | "description"
  | "kind"
  | "name"
  | "parent"
  | "parent.id"
  | "parent.model"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A named group of People that Campaigns are sent to: a list, a segment, or a topic people can opt in to or out of. Who is in it is AudienceMember records; whether they may be contacted is Consent. */
export interface Audience extends Envelope {
  /** who belongs in it and what it is used for */
  description?: string;
  /** static = members are added and removed by hand or by an importer; dynamic = computed from a rule */
  kind: "static" | "dynamic";
  name: string;
  /** whether a new member must confirm by a second step before their Consent is subscribed */
  opt_in?: "single" | "double";
}

export type AudienceInput = Omit<Audience, EnvelopeKey> & InputEnvelope;

export type AudienceWherePath =
  | "description"
  | "kind"
  | "name"
  | "opt_in"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One Person's or User's place in one Audience, with the time they joined. It says who is in the group and nothing about permission to contact them, which is Consent. */
export interface AudienceMember extends Envelope {
  audience: Ref<"audience">;
  /** who is in the audience: a Person, or a User of the product */
  contact: Ref<"person" | "user">;
  joined_at?: string;
}

export type AudienceMemberInput = Omit<AudienceMember, EnvelopeKey> & InputEnvelope;

export type AudienceMemberWherePath =
  | "audience"
  | "audience.id"
  | "audience.model"
  | "contact"
  | "contact.id"
  | "contact.model"
  | "joined_at"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One line of a bank or card statement, as the bank reported it: the date, the amount, which way the money moved, and what the bank called it. Matching it to a Payment, an Expense or a JournalEntry is reconciliation. */
export interface BankTransaction extends Envelope {
  /** the bank or card Account the statement belongs to */
  account: Ref<"account">;
  /** always positive */
  amount: Money;
  /** the payer or payee as the bank names it */
  counterparty_name?: string;
  /** the date the bank booked it */
  date: string;
  /** the text on the statement */
  description?: string;
  /** in = money arriving in the Account; out = money leaving it */
  direction: "in" | "out";
  /** the records that explain this line */
  matched?: (Ref<"payment" | "expense" | "journal_entry">)[];
  status: Status<"unmatched" | "matched" | "excluded">;
  /** the date it happened, when the bank gives one that differs */
  transaction_date?: string;
}

export type BankTransactionInput = Omit<BankTransaction, EnvelopeKey> & InputEnvelope;

export type BankTransactionWherePath =
  | "account"
  | "account.id"
  | "account.model"
  | "amount"
  | "amount.amount"
  | "amount.currency"
  | "counterparty_name"
  | "date"
  | "description"
  | "direction"
  | "matched"
  | "matched.id"
  | "matched.model"
  | "status"
  | "status.category"
  | "status.state"
  | "transaction_date"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One send to one or more Audiences on a channel: a newsletter, an announcement, a text blast, or one step of a Sequence. Subject, sender, content, schedule, a status from draft to sent, and the totals the sender reported. */
export interface Campaign extends Envelope {
  audiences?: Ref<"audience">[];
  /** plain text or Markdown; a source's design format stays in source.payload */
  body?: string;
  body_html?: string;
  /** the same values as Message.channel, so a Campaign and the Messages about it agree */
  channel: "email" | "chat" | "sms" | "phone" | "web" | "social" | "api" | "push" | "other";
  /** members of these are left out of the send */
  excluded_audiences?: Ref<"audience">[];
  /** the sender name and address recipients see */
  from?: Participant;
  /** broadcast = one send to its audiences; automated = sent to each Person as they reach a Sequence step; group = holds other Campaigns and is not sent itself */
  kind: "broadcast" | "automated" | "group";
  /** the internal name; recipients see the subject */
  name: string;
  /** the group Campaign this send belongs to */
  parent?: Ref<"campaign">;
  /** the line shown after the subject in an inbox */
  preview_text?: string;
  reply_to?: Participant;
  scheduled_at?: string;
  /** required once status is sent */
  sent_at?: string;
  /** the Sequence this send is a step of */
  sequence?: Ref<"sequence">;
  /** totals as the sending tool reported them; a snapshot, not kept up to date by the server */
  stats?: { bounces?: number; complaints?: number; delivered?: number; replies?: number; sent?: number; unique_clicks?: number; unique_opens?: number; unsubscribes?: number; };
  status: Status<"draft" | "scheduled" | "sending" | "sent" | "paused" | "cancelled" | "archived">;
  subject?: string;
  /** the tracking values added to links in the send */
  utm?: { campaign?: string; content?: string; medium?: string; source?: string; term?: string; };
}

export type CampaignInput = Omit<Campaign, EnvelopeKey> & InputEnvelope;

export type CampaignWherePath =
  | "audiences"
  | "audiences.id"
  | "audiences.model"
  | "body"
  | "body_html"
  | "channel"
  | "excluded_audiences"
  | "excluded_audiences.id"
  | "excluded_audiences.model"
  | "from"
  | "from.address"
  | "from.name"
  | "from.ref"
  | "from.ref.id"
  | "from.ref.model"
  | "from.role"
  | "from.status"
  | "kind"
  | "name"
  | "parent"
  | "parent.id"
  | "parent.model"
  | "preview_text"
  | "reply_to"
  | "reply_to.address"
  | "reply_to.name"
  | "reply_to.ref"
  | "reply_to.ref.id"
  | "reply_to.ref.model"
  | "reply_to.role"
  | "reply_to.status"
  | "scheduled_at"
  | "sent_at"
  | "sequence"
  | "sequence.id"
  | "sequence.model"
  | "stats"
  | "stats.bounces"
  | "stats.complaints"
  | "stats.delivered"
  | "stats.replies"
  | "stats.sent"
  | "stats.unique_clicks"
  | "stats.unique_opens"
  | "stats.unsubscribes"
  | "status"
  | "status.category"
  | "status.state"
  | "subject"
  | "utm"
  | "utm.campaign"
  | "utm.content"
  | "utm.medium"
  | "utm.source"
  | "utm.term"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A set of Documents published together: a site, a blog, a docs tree, a changelog or a help centre, with a slug and a public flag that publishes its published Documents. */
export interface Collection extends Envelope {
  description?: string;
  kind?: "site" | "blog" | "docs" | "changelog" | "help" | "other";
  name: string;
  /** makes its published Documents publicly readable through the Content pack's public policy */
  public: boolean;
  slug: string;
}

export type CollectionInput = Omit<Collection, EnvelopeKey> & InputEnvelope;

export type CollectionWherePath =
  | "description"
  | "kind"
  | "name"
  | "public"
  | "slug"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Whether a Person may be sent marketing on one channel, for everything or for one Audience, with when and how they opted in or out. An unsubscribe, a hard bounce and a spam complaint are all Consents. */
export interface Consent extends Envelope {
  /** the email address or phone number the consent covers, as given; absent means every address of the Person on this channel */
  address?: string;
  /** the scope; absent means every send on this channel */
  audience?: Ref<"audience">;
  /** the send whose unsubscribe link or bounce caused the opt-out */
  campaign?: Ref<"campaign">;
  /** the same values as Message.channel; WhatsApp is chat, with the number in address */
  channel: "email" | "chat" | "sms" | "phone" | "web" | "social" | "api" | "push" | "other";
  /** whose permission this is: a Person, or a User of the product */
  contact: Ref<"person" | "user">;
  /** how the current status was given */
  method?: "form" | "import" | "api" | "manual" | "automation" | "integration" | "preference_page" | "message_link" | "other";
  opted_in_at?: string;
  opted_out_at?: string;
  /** why the status is unsubscribed or suppressed */
  reason?: "user_request" | "hard_bounce" | "complaint" | "invalid_address" | "admin" | "other";
  /** subscribed = may be sent to; pending = asked to confirm and has not yet; unsubscribed = opted out; suppressed = must not be sent to for the reason given */
  status: Status<"subscribed" | "unsubscribed" | "pending" | "suppressed">;
}

export type ConsentInput = Omit<Consent, EnvelopeKey> & InputEnvelope;

export type ConsentWherePath =
  | "address"
  | "audience"
  | "audience.id"
  | "audience.model"
  | "campaign"
  | "campaign.id"
  | "campaign.model"
  | "channel"
  | "contact"
  | "contact.id"
  | "contact.model"
  | "method"
  | "opted_in_at"
  | "opted_out_at"
  | "reason"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Who you bill: the name, email and addresses that Orders, Invoices, Subscriptions and Payments go to, with the terms you sell on. Shaped like a Stripe customer, and optionally linked to the Person or Organization it is. */
export interface Customer extends Envelope {
  /** the billing address; the default for their Invoices and Orders */
  bill_to?: Address;
  /** ISO 4217; the currency they are billed in unless an Order or Invoice says otherwise */
  currency?: string;
  /** the address invoices and receipts are sent to */
  email?: string;
  /** the name bills are addressed to: a person's full name or a business name */
  name?: string;
  /** your own customer or account number */
  number?: string;
  /** the Organization this customer is, when it is a company you know */
  organization?: Ref<"organization">;
  /** the Person this customer is, or your contact at the company, when you know them */
  person?: Ref<"person">;
  phone?: string;
  /** where goods go by default */
  ship_to?: Address;
  /** none = taxed as usual; exempt = no tax is charged; reverse = no tax is charged because the buyer accounts for it, which the invoice has to say. The certificate is a File about the Customer */
  tax_exempt?: "none" | "exempt" | "reverse";
  /** payment terms as text, e.g. Net 30; the default for their Invoices */
  terms?: string;
}

export type CustomerInput = Omit<Customer, EnvelopeKey> & InputEnvelope;

export type CustomerWherePath =
  | "bill_to"
  | "bill_to.country"
  | "bill_to.geo"
  | "bill_to.geo.lat"
  | "bill_to.geo.lon"
  | "bill_to.kind"
  | "bill_to.lines"
  | "bill_to.locality"
  | "bill_to.postal_code"
  | "bill_to.primary"
  | "bill_to.region"
  | "currency"
  | "email"
  | "name"
  | "number"
  | "organization"
  | "organization.id"
  | "organization.model"
  | "person"
  | "person.id"
  | "person.model"
  | "phone"
  | "ship_to"
  | "ship_to.country"
  | "ship_to.geo"
  | "ship_to.geo.lat"
  | "ship_to.geo.lon"
  | "ship_to.kind"
  | "ship_to.lines"
  | "ship_to.locality"
  | "ship_to.postal_code"
  | "ship_to.primary"
  | "ship_to.region"
  | "tax_exempt"
  | "terms"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A potential sale to an Organization or a Person, tracked through a Pipeline, with an amount, a probability and an expected close. Won or lost is the status category. */
export interface Deal extends Envelope {
  amount?: Money;
  /** set when status.category leaves open */
  closed_at?: string;
  description?: string;
  expected_close?: string;
  name: string;
  organization?: Ref<"organization">;
  people?: { person: Ref<"person">; primary?: boolean; role?: string; }[];
  /** left out on create, the workspace's default pipeline is used; one named Sales is made if there is none */
  pipeline: Ref<"pipeline">;
  /** 0 to 1; defaults from the stage */
  probability?: string;
  /** a stage key of the pipeline; left out on create, its first open stage */
  stage: string;
  /** category defaults from the stage's category */
  status: Status<"open" | "won" | "lost">;
}

export type DealInput = Omit<Deal, EnvelopeKey> & InputEnvelope;

export type DealWherePath =
  | "amount"
  | "amount.amount"
  | "amount.currency"
  | "closed_at"
  | "description"
  | "expected_close"
  | "name"
  | "organization"
  | "organization.id"
  | "organization.model"
  | "people"
  | "people.person"
  | "people.person.id"
  | "people.person.model"
  | "people.primary"
  | "people.role"
  | "pipeline"
  | "pipeline.id"
  | "pipeline.model"
  | "probability"
  | "stage"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One piece of content in a Collection: a page, a post, a docs article, a changelog entry or a help article, in Markdown, with a status from draft to published, authors, SEO metadata and an optional parent for hierarchies. */
export interface Document extends Envelope {
  /** at least one */
  authors: (Ref<"member" | "person">)[];
  /** Markdown; a source's native rich text stays in source.payload */
  body?: string;
  collection: Ref<"collection">;
  cover?: Ref<"file">;
  /** BCP 47 */
  locale?: string;
  order?: number;
  /** docs hierarchy */
  parent?: Ref<"document">;
  /** set by the server on the first transition to published when absent; a future value schedules */
  published_at?: string;
  seo?: SEO;
  slug: string;
  status: Status<"draft" | "review" | "published" | "archived">;
  summary?: string;
  title: string;
}

export type DocumentInput = Omit<Document, EnvelopeKey> & InputEnvelope;

export type DocumentWherePath =
  | "authors"
  | "authors.id"
  | "authors.model"
  | "body"
  | "collection"
  | "collection.id"
  | "collection.model"
  | "cover"
  | "cover.id"
  | "cover.model"
  | "locale"
  | "order"
  | "parent"
  | "parent.id"
  | "parent.model"
  | "published_at"
  | "seo"
  | "seo.canonical_url"
  | "seo.description"
  | "seo.no_index"
  | "seo.title"
  | "slug"
  | "status"
  | "status.category"
  | "status.state"
  | "summary"
  | "title"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One Person's run through one Sequence: when they entered, where it stands, and when and how it ended. */
export interface Enrollment extends Envelope {
  /** who is going through the sequence: a Person, or a User of the product */
  contact: Ref<"person" | "user">;
  enrolled_at: string;
  /** set when status leaves active and paused */
  finished_at?: string;
  sequence: Ref<"sequence">;
  status: Status<"active" | "paused" | "finished" | "exited" | "failed">;
}

export type EnrollmentInput = Omit<Enrollment, EnvelopeKey> & InputEnvelope;

export type EnrollmentWherePath =
  | "contact"
  | "contact.id"
  | "contact.model"
  | "enrolled_at"
  | "finished_at"
  | "sequence"
  | "sequence.id"
  | "sequence.model"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A scheduled block of time: a meeting, a call, an appointment, a reminder. One record per series; a logged call or meeting is an Event too. */
export interface Event extends Envelope {
  about?: Ref[];
  all_day?: boolean;
  attendees?: Participant[];
  conference_url?: string;
  description?: string;
  location?: string;
  organizer?: Participant;
  /** start inclusive; end exclusive, omitted for a zero-duration event */
  period: Period;
  recurrence?: Recurrence;
  status: Status<"confirmed" | "tentative" | "cancelled">;
  /** IANA zone of start and end */
  timezone?: string;
  title?: string;
}

export type EventInput = Omit<Event, EnvelopeKey> & InputEnvelope;

export type EventWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "all_day"
  | "attendees"
  | "attendees.address"
  | "attendees.name"
  | "attendees.ref"
  | "attendees.ref.id"
  | "attendees.ref.model"
  | "attendees.role"
  | "attendees.status"
  | "conference_url"
  | "description"
  | "location"
  | "organizer"
  | "organizer.address"
  | "organizer.name"
  | "organizer.ref"
  | "organizer.ref.id"
  | "organizer.ref.model"
  | "organizer.role"
  | "organizer.status"
  | "period"
  | "period.end"
  | "period.start"
  | "recurrence"
  | "recurrence.rrule"
  | "status"
  | "status.category"
  | "status.state"
  | "timezone"
  | "title"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Money already spent: a card purchase, a cash payment, something a person paid out of pocket. What it was for, split across Accounts, with the receipt. A bill to be paid later is a payable Invoice. */
export interface Expense extends Envelope {
  date: string;
  description?: string;
  /** who made the purchase */
  incurred_by?: Ref<"person" | "member">;
  kind: "expense" | "refund";
  lines: { account?: Ref<"account">; amount: Money; billable?: boolean; customer?: Ref<"customer">; description?: string; project?: Ref<"project">; tax_amount?: Money; tax_rate?: Ref<"tax_rate">; }[];
  /** the bank */
  paid_from?: Ref<"account">;
  /** the receipt or slip number */
  reference?: string;
  /** true when incurred_by paid personally and is owed the money back */
  reimbursable?: boolean;
  supplier?: Ref<"organization" | "person">;
  /** whether lines.amount includes tax; a receipt usually does */
  tax_inclusive?: boolean;
  tax_total?: Money;
  /** what was paid */
  total: Money;
}

export type ExpenseInput = Omit<Expense, EnvelopeKey> & InputEnvelope;

export type ExpenseWherePath =
  | "date"
  | "description"
  | "incurred_by"
  | "incurred_by.id"
  | "incurred_by.model"
  | "kind"
  | "lines"
  | "lines.account"
  | "lines.account.id"
  | "lines.account.model"
  | "lines.amount"
  | "lines.amount.amount"
  | "lines.amount.currency"
  | "lines.billable"
  | "lines.customer"
  | "lines.customer.id"
  | "lines.customer.model"
  | "lines.description"
  | "lines.project"
  | "lines.project.id"
  | "lines.project.model"
  | "lines.tax_amount"
  | "lines.tax_amount.amount"
  | "lines.tax_amount.currency"
  | "lines.tax_rate"
  | "lines.tax_rate.id"
  | "lines.tax_rate.model"
  | "paid_from"
  | "paid_from.id"
  | "paid_from.model"
  | "reference"
  | "reimbursable"
  | "supplier"
  | "supplier.id"
  | "supplier.model"
  | "tax_inclusive"
  | "tax_total"
  | "tax_total.amount"
  | "tax_total.currency"
  | "total"
  | "total.amount"
  | "total.currency"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Stored or referenced binary content with a name and a type. The bytes live in object storage or on disk; the record holds the name, type, size and location. */
export interface File extends Envelope {
  about?: Ref[];
  /** detected by the server; importers fall back to the extension or application/octet-stream */
  mime_type: string;
  name: string;
  /** bytes; absent for native cloud documents */
  size?: number;
  storage: { key: string; provider: string; };
}

export type FileInput = Omit<File, EnvelopeKey> & InputEnvelope;

export type FileWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "mime_type"
  | "name"
  | "size"
  | "storage"
  | "storage.key"
  | "storage.provider"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One delivery of some or all of an Order's lines: a shipment with a carrier and a tracking number, a pickup, a local delivery or a digital delivery. */
export interface Fulfillment extends Envelope {
  carrier?: string;
  lines: { order_line: string; quantity: string; }[];
  method: "shipping" | "pickup" | "local_delivery" | "digital";
  order: Ref<"order">;
  /** required once status is shipped or delivered */
  shipped_at?: string;
  status: Status<"pending" | "shipped" | "delivered" | "cancelled">;
  tracking_number?: string;
  tracking_url?: string;
}

export type FulfillmentInput = Omit<Fulfillment, EnvelopeKey> & InputEnvelope;

export type FulfillmentWherePath =
  | "carrier"
  | "lines"
  | "lines.order_line"
  | "lines.quantity"
  | "method"
  | "order"
  | "order.id"
  | "order.model"
  | "shipped_at"
  | "status"
  | "status.category"
  | "status.state"
  | "tracking_number"
  | "tracking_url"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** How a principal authenticates: a provider's stable subject bound to a Member (an operator) or a Person (an end user), with the asserted email and the kinds of factor used. Credential material lives in the auth store, never here. */
export interface Identity extends Envelope {
  /** mapped provider claims; never tokens */
  claims?: Record<string, unknown>;
  /** the address this login asserts; never a key */
  email?: string;
  email_verified: boolean;
  /** the kinds of credential used; device and enrolment details live in the auth store */
  factors: ("magic_link" | "password" | "passkey" | "totp" | "sms" | "oauth" | "saml" | "api_key")[];
  /** touched at most once an hour; drives the monthly active user count */
  last_seen_at?: string;
  /** operator or end user */
  principal: Ref<"member" | "person">;
  /** builtin, or the issuer URL of an external provider */
  provider: string;
  status: Status<"active" | "disabled">;
  /** the provider's stable id (OIDC sub) */
  subject: string;
}

export type IdentityInput = Omit<Identity, EnvelopeKey> & InputEnvelope;

export type IdentityWherePath =
  | "claims"
  | "email"
  | "email_verified"
  | "factors"
  | "last_seen_at"
  | "principal"
  | "principal.id"
  | "principal.model"
  | "provider"
  | "status"
  | "status.category"
  | "status.state"
  | "subject"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One execution of an importer: which importer, in which mode, with what outcome and per-model counts. Every record it wrote carries its id in source.import_run. */
export interface ImportRun extends Envelope {
  /** per model: {created, updated, skipped, errors} */
  counts: Record<string, unknown>;
  dry_run: boolean;
  errors?: { code: string; message: string; path?: string; row?: number; }[];
  finished_at?: string;
  /** csv, stripe, supabase, ... */
  importer: string;
  mode: "once" | "continuous";
  started_at: string;
  status: "running" | "succeeded" | "failed" | "partial";
}

export type ImportRunInput = Omit<ImportRun, EnvelopeKey> & InputEnvelope;

export type ImportRunWherePath =
  | "counts"
  | "dry_run"
  | "errors"
  | "errors.code"
  | "errors.message"
  | "errors.path"
  | "errors.row"
  | "finished_at"
  | "importer"
  | "mode"
  | "started_at"
  | "status"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A statement of money owed for goods or services: receivable when we issued it, payable when we received it (a bill). Lines with amounts and taxes, totals, a status from draft to paid, and the payments applied to it. */
export interface Invoice extends Envelope {
  /** the Deal, the Project */
  about?: Ref[];
  /** customer credit and credit notes applied to this invoice: owed less, without a Payment */
  amount_credited?: Money;
  /** total minus amount_credited minus amount_paid; what is still to be collected */
  amount_due: Money;
  /** maintained from applied Payments */
  amount_paid: Money;
  /** the billing address as printed; defaults from the customer's bill_to */
  bill_to?: Address;
  /** ISO 4217; every Money on the invoice uses it */
  currency: string;
  /** who owes it; required on a receivable, absent on a payable */
  customer?: Ref<"customer">;
  /** a bill is a payable Invoice */
  direction: "receivable" | "payable";
  /** document-level discount */
  discount_total?: Money;
  /** absent when the invoice is charged automatically and has no due date */
  due_at?: string;
  issued_at: string;
  lines: { account?: Ref<"account">; amount: Money; description: string; discount?: Money; period?: Period; price?: Ref<"price">; product?: Ref<"product">; quantity: string; tax_amount?: Money; tax_rate?: Ref<"tax_rate">; unit?: string; unit_price: Money; }[];
  /** a customer-facing note printed on the invoice */
  memo?: string;
  /** required once status is not draft; unique per workspace when receivable, per supplier when payable */
  number?: string;
  paid_at?: string;
  /** the buyer's PO or reference */
  reference?: string;
  status: Status<"draft" | "open" | "paid" | "void" | "uncollectible">;
  subscription?: Ref<"subscription">;
  /** the sum of lines.amount */
  subtotal: Money;
  /** who is owed; required on a payable, absent on a receivable */
  supplier?: Ref<"organization" | "person">;
  tax_inclusive: boolean;
  tax_total: Money;
  /** payment terms as text, e.g. Net 30 */
  terms?: string;
  total: Money;
}

export type InvoiceInput = Omit<Invoice, EnvelopeKey> & InputEnvelope;

export type InvoiceWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "amount_credited"
  | "amount_credited.amount"
  | "amount_credited.currency"
  | "amount_due"
  | "amount_due.amount"
  | "amount_due.currency"
  | "amount_paid"
  | "amount_paid.amount"
  | "amount_paid.currency"
  | "bill_to"
  | "bill_to.country"
  | "bill_to.geo"
  | "bill_to.geo.lat"
  | "bill_to.geo.lon"
  | "bill_to.kind"
  | "bill_to.lines"
  | "bill_to.locality"
  | "bill_to.postal_code"
  | "bill_to.primary"
  | "bill_to.region"
  | "currency"
  | "customer"
  | "customer.id"
  | "customer.model"
  | "direction"
  | "discount_total"
  | "discount_total.amount"
  | "discount_total.currency"
  | "due_at"
  | "issued_at"
  | "lines"
  | "lines.account"
  | "lines.account.id"
  | "lines.account.model"
  | "lines.amount"
  | "lines.amount.amount"
  | "lines.amount.currency"
  | "lines.description"
  | "lines.discount"
  | "lines.discount.amount"
  | "lines.discount.currency"
  | "lines.period"
  | "lines.period.end"
  | "lines.period.start"
  | "lines.price"
  | "lines.price.id"
  | "lines.price.model"
  | "lines.product"
  | "lines.product.id"
  | "lines.product.model"
  | "lines.quantity"
  | "lines.tax_amount"
  | "lines.tax_amount.amount"
  | "lines.tax_amount.currency"
  | "lines.tax_rate"
  | "lines.tax_rate.id"
  | "lines.tax_rate.model"
  | "lines.unit"
  | "lines.unit_price"
  | "lines.unit_price.amount"
  | "lines.unit_price.currency"
  | "memo"
  | "number"
  | "paid_at"
  | "reference"
  | "status"
  | "status.category"
  | "status.state"
  | "subscription"
  | "subscription.id"
  | "subscription.model"
  | "subtotal"
  | "subtotal.amount"
  | "subtotal.currency"
  | "supplier"
  | "supplier.id"
  | "supplier.model"
  | "tax_inclusive"
  | "tax_total"
  | "tax_total.amount"
  | "tax_total.currency"
  | "terms"
  | "total"
  | "total.amount"
  | "total.currency"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A dated set of debits and credits to Accounts that add up to the same amount: the unit the ledger is made of. Posted entries are the books; an Account's balance is the sum of its lines. */
export interface JournalEntry extends Envelope {
  /** the Invoice, Payment or Expense this entry records */
  about?: Ref[];
  /** the day the entry takes effect in the books */
  date: string;
  description?: string;
  lines: ({ account: Ref<"account">; amount: Money; description?: string; side: "debit" | "credit"; })[];
  number?: string;
  status: Status<"draft" | "posted" | "void">;
}

export type JournalEntryInput = Omit<JournalEntry, EnvelopeKey> & InputEnvelope;

export type JournalEntryWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "date"
  | "description"
  | "lines"
  | "lines.account"
  | "lines.account.id"
  | "lines.account.model"
  | "lines.amount"
  | "lines.amount.amount"
  | "lines.amount.currency"
  | "lines.description"
  | "lines.side"
  | "number"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An operator of the workspace: a person on the team, an agent or a service, with roles. Authorization, audit and the owner and assignee fields point at Members. */
export interface Member extends Envelope {
  display_name: string;
  /** set while status is invited; the magic link sent to this email activates the Member */
  invitation?: { email: string; expires_at?: string; invited_by?: Ref<"member">; };
  kind: "person" | "agent" | "service";
  /** the operator's own Person record */
  person?: Ref<"person">;
  /** owner, admin, member, or a custom role name that policies grant */
  roles: string[];
  status: Status<"invited" | "active" | "suspended">;
}

export type MemberInput = Omit<Member, EnvelopeKey> & InputEnvelope;

export type MemberWherePath =
  | "display_name"
  | "invitation"
  | "invitation.email"
  | "invitation.expires_at"
  | "invitation.invited_by"
  | "invitation.invited_by.id"
  | "invitation.invited_by.model"
  | "kind"
  | "person"
  | "person.id"
  | "person.model"
  | "roles"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** One message on a channel: an email, a chat message, an SMS, a call record, with sender, recipients, body and the records it is about. A Ticket's conversation is its Messages. */
export interface Message extends Envelope {
  /** the Ticket, the Deal */
  about?: Ref[];
  attachments?: Ref<"file">[];
  bcc?: Participant[];
  /** plain text or Markdown; may be empty when the message is only attachments */
  body: string;
  body_html?: string;
  cc?: Participant[];
  /** the vocabulary Campaign and Consent share; WhatsApp, Slack and in-app chat are all chat */
  channel: "email" | "chat" | "sms" | "phone" | "web" | "social" | "api" | "push" | "other";
  /** outbound only */
  delivery?: "draft" | "queued" | "sent" | "delivered" | "failed";
  direction: "inbound" | "outbound" | "internal";
  from: Participant;
  in_reply_to?: Ref<"message">;
  reply_to?: Participant[];
  sent_at: string;
  subject?: string;
  /** opaque grouping key: a mail thread id, a chat channel and thread, a ticket id */
  thread_key?: string;
  to?: Participant[];
}

export type MessageInput = Omit<Message, EnvelopeKey> & InputEnvelope;

export type MessageWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "attachments"
  | "attachments.id"
  | "attachments.model"
  | "bcc"
  | "bcc.address"
  | "bcc.name"
  | "bcc.ref"
  | "bcc.ref.id"
  | "bcc.ref.model"
  | "bcc.role"
  | "bcc.status"
  | "body"
  | "body_html"
  | "cc"
  | "cc.address"
  | "cc.name"
  | "cc.ref"
  | "cc.ref.id"
  | "cc.ref.model"
  | "cc.role"
  | "cc.status"
  | "channel"
  | "delivery"
  | "direction"
  | "from"
  | "from.address"
  | "from.name"
  | "from.ref"
  | "from.ref.id"
  | "from.ref.model"
  | "from.role"
  | "from.status"
  | "in_reply_to"
  | "in_reply_to.id"
  | "in_reply_to.model"
  | "reply_to"
  | "reply_to.address"
  | "reply_to.name"
  | "reply_to.ref"
  | "reply_to.ref.id"
  | "reply_to.ref.model"
  | "reply_to.role"
  | "reply_to.status"
  | "sent_at"
  | "subject"
  | "thread_key"
  | "to"
  | "to.address"
  | "to.name"
  | "to.ref"
  | "to.ref.id"
  | "to.ref.model"
  | "to.role"
  | "to.status"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Free text about one or more records: an internal note, a comment, a meeting summary. A Note about exactly one record is a comment on it. */
export interface Note extends Envelope {
  /** one record makes it a comment; several make a CRM note */
  about: Ref[];
  attachments?: Ref<"file">[];
  /** a guest's comment is a Note by a Person */
  author: Ref<"member" | "person">;
  /** Markdown */
  body: string;
  visibility?: "internal" | "shared";
}

export type NoteInput = Omit<Note, EnvelopeKey> & InputEnvelope;

export type NoteWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "attachments"
  | "attachments.id"
  | "attachments.model"
  | "author"
  | "author.id"
  | "author.model"
  | "body"
  | "visibility"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A customer's purchase: what was bought, at what price, where it goes, and how far along it is. Lines with quantities and amounts, totals, and three statuses: the order's own, payment and fulfillment. */
export interface Order extends Envelope {
  /** the Invoice raised for it, the Deal it came from */
  about?: Ref[];
  /** the billing address as given; defaults from the customer's bill_to */
  bill_to?: Address;
  /** ISO 4217; every Money on the order uses it */
  currency: string;
  /** the buyer; absent only when nobody is known, as in a walk-in sale */
  customer?: Ref<"customer">;
  discount_codes?: string[];
  /** order-level discount */
  discount_total?: Money;
  /** for a quote: when the offer lapses */
  expires_at?: string;
  fulfillment_status: "unfulfilled" | "partial" | "fulfilled";
  lines: { amount: Money; description: string; discount?: Money; key: string; price?: Ref<"price">; product?: Ref<"product">; quantity: string; sku?: string; tax_amount?: Money; unit_price: Money; }[];
  /** the number the customer sees; unique in the workspace */
  number?: string;
  payment_status: "unpaid" | "authorized" | "partially_paid" | "paid" | "partially_refunded" | "refunded" | "voided";
  /** when the buyer committed; required once the order leaves draft */
  placed_at?: string;
  /** where the goods go, as given at checkout; defaults from the customer's ship_to */
  ship_to?: Address;
  /** the delivery option chosen at checkout, as text */
  shipping_method?: string;
  shipping_total?: Money;
  /** draft = a cart or a quote not yet placed; open = placed and in progress; completed = nothing left to do; cancelled */
  status: Status<"draft" | "open" | "completed" | "cancelled">;
  /** the sum of lines.amount */
  subtotal: Money;
  tax_inclusive: boolean;
  tax_total?: Money;
  total: Money;
}

export type OrderInput = Omit<Order, EnvelopeKey> & InputEnvelope;

export type OrderWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "bill_to"
  | "bill_to.country"
  | "bill_to.geo"
  | "bill_to.geo.lat"
  | "bill_to.geo.lon"
  | "bill_to.kind"
  | "bill_to.lines"
  | "bill_to.locality"
  | "bill_to.postal_code"
  | "bill_to.primary"
  | "bill_to.region"
  | "currency"
  | "customer"
  | "customer.id"
  | "customer.model"
  | "discount_codes"
  | "discount_total"
  | "discount_total.amount"
  | "discount_total.currency"
  | "expires_at"
  | "fulfillment_status"
  | "lines"
  | "lines.amount"
  | "lines.amount.amount"
  | "lines.amount.currency"
  | "lines.description"
  | "lines.discount"
  | "lines.discount.amount"
  | "lines.discount.currency"
  | "lines.key"
  | "lines.price"
  | "lines.price.id"
  | "lines.price.model"
  | "lines.product"
  | "lines.product.id"
  | "lines.product.model"
  | "lines.quantity"
  | "lines.sku"
  | "lines.tax_amount"
  | "lines.tax_amount.amount"
  | "lines.tax_amount.currency"
  | "lines.unit_price"
  | "lines.unit_price.amount"
  | "lines.unit_price.currency"
  | "number"
  | "payment_status"
  | "placed_at"
  | "ship_to"
  | "ship_to.country"
  | "ship_to.geo"
  | "ship_to.geo.lat"
  | "ship_to.geo.lon"
  | "ship_to.kind"
  | "ship_to.lines"
  | "ship_to.locality"
  | "ship_to.postal_code"
  | "ship_to.primary"
  | "ship_to.region"
  | "shipping_method"
  | "shipping_total"
  | "shipping_total.amount"
  | "shipping_total.currency"
  | "status"
  | "status.category"
  | "status.state"
  | "subtotal"
  | "subtotal.amount"
  | "subtotal.currency"
  | "tax_inclusive"
  | "tax_total"
  | "tax_total.amount"
  | "tax_total.currency"
  | "total"
  | "total.amount"
  | "total.currency"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Goods coming back from an Order: which lines, how many, why, and how far the return has got. The money going back is a Payment of kind refund. */
export interface OrderReturn extends Envelope {
  lines: { order_line: string; quantity: string; }[];
  order: Ref<"order">;
  reason?: string;
  /** requested = asked for; open = approved, goods on their way; received = goods are back; cancelled = declined or withdrawn */
  status: Status<"requested" | "open" | "received" | "cancelled">;
}

export type OrderReturnInput = Omit<OrderReturn, EnvelopeKey> & InputEnvelope;

export type OrderReturnWherePath =
  | "lines"
  | "lines.order_line"
  | "lines.quantity"
  | "order"
  | "order.id"
  | "order.model"
  | "reason"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A company, nonprofit, government body or household: a customer, a vendor, a partner or an account. The relationship to the workspace lives on Customers, Deals, Invoices, affiliations and tags, never on the Organization. */
export interface Organization extends Envelope {
  /** kind billing, shipping, mailing, work or other */
  addresses?: Address[];
  description?: string;
  /** shared addresses such as billing@ or info@, labelled; a person's own address stays on the Person */
  emails?: ContactPoint[];
  logo?: Ref<"file">;
  name: string;
  parent?: Ref<"organization">;
  phones?: ContactPoint[];
  /** website first; social profiles after */
  urls?: ContactPoint[];
}

export type OrganizationInput = Omit<Organization, EnvelopeKey> & InputEnvelope;

export type OrganizationWherePath =
  | "addresses"
  | "addresses.country"
  | "addresses.geo"
  | "addresses.geo.lat"
  | "addresses.geo.lon"
  | "addresses.kind"
  | "addresses.lines"
  | "addresses.locality"
  | "addresses.postal_code"
  | "addresses.primary"
  | "addresses.region"
  | "description"
  | "emails"
  | "emails.label"
  | "emails.primary"
  | "emails.value"
  | "emails.verified_at"
  | "logo"
  | "logo.id"
  | "logo.model"
  | "name"
  | "parent"
  | "parent.id"
  | "parent.model"
  | "phones"
  | "phones.label"
  | "phones.primary"
  | "phones.value"
  | "phones.verified_at"
  | "urls"
  | "urls.label"
  | "urls.primary"
  | "urls.value"
  | "urls.verified_at"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** Money that moved against invoices: a customer paying us (receivable), us paying a vendor (payable), or a refund of either. */
export interface Payment extends Envelope {
  /** what the money was for when it is not an Invoice: the Order paid, the Return refunded */
  about?: Ref[];
  /** the bank, card or cash Account the money arrived in or left */
  account?: Ref<"account">;
  amount: Money;
  applied?: { amount: Money; invoice: Ref<"invoice">; }[];
  /** who paid, or was refunded, on a receivable; absent only when the payer is not known */
  customer?: Ref<"customer">;
  direction: "receivable" | "payable";
  /** what the payment processor kept; amount minus fee is the net that is paid out */
  fee?: Money;
  kind: "payment" | "refund";
  method?: "card" | "bank_transfer" | "direct_debit" | "cash" | "check" | "wallet" | "other";
  paid_at: string;
  /** check number, bank reference, processor id or remittance text */
  reference?: string;
  refund_of?: Ref<"payment">;
  status: Status<"pending" | "succeeded" | "failed" | "cancelled">;
  /** who was paid, or refunded us, on a payable; absent only when the payee is not known */
  supplier?: Ref<"organization" | "person">;
}

export type PaymentInput = Omit<Payment, EnvelopeKey> & InputEnvelope;

export type PaymentWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "account"
  | "account.id"
  | "account.model"
  | "amount"
  | "amount.amount"
  | "amount.currency"
  | "applied"
  | "applied.amount"
  | "applied.amount.amount"
  | "applied.amount.currency"
  | "applied.invoice"
  | "applied.invoice.id"
  | "applied.invoice.model"
  | "customer"
  | "customer.id"
  | "customer.model"
  | "direction"
  | "fee"
  | "fee.amount"
  | "fee.currency"
  | "kind"
  | "method"
  | "paid_at"
  | "reference"
  | "refund_of"
  | "refund_of.id"
  | "refund_of.model"
  | "status"
  | "status.category"
  | "status.state"
  | "supplier"
  | "supplier.id"
  | "supplier.model"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A human being: a customer, a contact, an employee, or an end user of the product. */
export interface Person extends Envelope {
  addresses?: Address[];
  /** Organizations this person belongs to, with role, primary flag and period */
  affiliations?: Affiliation[];
  avatar?: Ref<"file">;
  birthday?: string;
  description?: string;
  emails?: ContactPoint[];
  job_title?: string;
  /** BCP 47; the OIDC locale claim */
  locale?: string;
  name: Name;
  /** label mobile, home, fax, work or other */
  phones?: ContactPoint[];
  /** IANA zone; the OIDC zoneinfo claim */
  timezone?: string;
  /** websites and social profiles; the URL identifies the network */
  urls?: ContactPoint[];
}

export type PersonInput = Omit<Person, EnvelopeKey> & InputEnvelope;

export type PersonWherePath =
  | "addresses"
  | "addresses.country"
  | "addresses.geo"
  | "addresses.geo.lat"
  | "addresses.geo.lon"
  | "addresses.kind"
  | "addresses.lines"
  | "addresses.locality"
  | "addresses.postal_code"
  | "addresses.primary"
  | "addresses.region"
  | "affiliations"
  | "affiliations.organization"
  | "affiliations.organization.id"
  | "affiliations.organization.model"
  | "affiliations.period"
  | "affiliations.period.end"
  | "affiliations.period.start"
  | "affiliations.primary"
  | "affiliations.role"
  | "avatar"
  | "avatar.id"
  | "avatar.model"
  | "birthday"
  | "description"
  | "emails"
  | "emails.label"
  | "emails.primary"
  | "emails.value"
  | "emails.verified_at"
  | "job_title"
  | "locale"
  | "name"
  | "name.family"
  | "name.full"
  | "name.given"
  | "name.middle"
  | "name.nickname"
  | "name.prefix"
  | "name.suffix"
  | "phones"
  | "phones.label"
  | "phones.primary"
  | "phones.value"
  | "phones.verified_at"
  | "timezone"
  | "urls"
  | "urls.label"
  | "urls.primary"
  | "urls.value"
  | "urls.verified_at"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An ordered set of stages that Deals move through, each mapped to one of the standard categories open, won or lost. A workspace has one default pipeline. */
export interface Pipeline extends Envelope {
  /** the pipeline new Deals go to when none is given */
  default?: boolean;
  name: string;
  stages: ({ archived?: boolean; category: "open" | "won" | "lost"; key: string; label: string; order: number; probability?: string; })[];
}

export type PipelineInput = Omit<Pipeline, EnvelopeKey> & InputEnvelope;

export type PipelineWherePath =
  | "default"
  | "name"
  | "stages"
  | "stages.archived"
  | "stages.category"
  | "stages.key"
  | "stages.label"
  | "stages.order"
  | "stages.probability"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A rule: which principals may do which actions on which model, narrowed by a filter in the query grammar. Packs ship defaults, admins edit them, Shares compile into them. */
export interface Policy extends Envelope {
  actions: ("read" | "create" | "update" | "delete")[];
  /** a model name, or * for every model */
  applies_to: string;
  enabled: boolean;
  /** field allow-list for read or update */
  fields?: string[];
  name: string;
  /** who created it */
  origin: "pack" | "workspace" | "share";
  /** the class of caller the policy applies to */
  principal: { kind: "role" | "end_user" | "share" | "public"; value?: string; };
  /** a where object of the query grammar; variables @principal.person, @principal.member, @principal.identity, @principal.affiliated_organizations, @share.id, @now */
  where?: Record<string, unknown>;
}

export type PolicyInput = Omit<Policy, EnvelopeKey> & InputEnvelope;

export type PolicyWherePath =
  | "actions"
  | "applies_to"
  | "enabled"
  | "fields"
  | "name"
  | "origin"
  | "principal"
  | "principal.kind"
  | "principal.value"
  | "where"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An amount at which a Product is sold, once or on a recurring interval. Subscription items and Invoice lines point at Prices. */
export interface Price extends Envelope {
  active: boolean;
  /** per unit, per interval; tax per tax_inclusive. Absent only for a tiered price or one the buyer chooses */
  amount?: Money;
  interval: "one_time" | "day" | "week" | "month" | "year";
  /** intervals between charges; 3 with month bills quarterly */
  interval_count?: number;
  /** a short label: Monthly, Annual, 2 seats */
  name?: string;
  product: Ref<"product">;
  /** whether amount includes tax; absent when the source does not say */
  tax_inclusive?: boolean;
}

export type PriceInput = Omit<Price, EnvelopeKey> & InputEnvelope;

export type PriceWherePath =
  | "active"
  | "amount"
  | "amount.amount"
  | "amount.currency"
  | "interval"
  | "interval_count"
  | "name"
  | "product"
  | "product.id"
  | "product.model"
  | "tax_inclusive"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A thing the business sells or buys: a good, a service or a digital item. What it costs lives on a Price in the Billing pack. */
export interface Product extends Envelope {
  active: boolean;
  description?: string;
  kind?: "good" | "service" | "digital";
  name: string;
  /** the default tax rate for lines of this product */
  tax_rate?: Ref<"tax_rate">;
  /** default unit of measure for invoice lines: a UN/ECE Rec 20 code (C62, HUR) or a word (seat, hour) */
  unit?: string;
}

export type ProductInput = Omit<Product, EnvelopeKey> & InputEnvelope;

export type ProductWherePath =
  | "active"
  | "description"
  | "kind"
  | "name"
  | "tax_rate"
  | "tax_rate.id"
  | "tax_rate.model"
  | "unit"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A container of work with a lifecycle: planned, active, paused, done or cancelled. Tasks belong to it. */
export interface Project extends Envelope {
  /** the client, the deal */
  about?: Ref[];
  /** hidden from default views; independent of status */
  archived_at?: string;
  description?: string;
  members?: Ref<"member">[];
  name: string;
  status: Status<"planned" | "active" | "paused" | "done" | "cancelled">;
}

export type ProjectInput = Omit<Project, EnvelopeKey> & InputEnvelope;

export type ProjectWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "archived_at"
  | "description"
  | "members"
  | "members.id"
  | "members.model"
  | "name"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An ordered series of steps a Person goes through one at a time: an outbound cadence of emails, calls and tasks, a welcome series, a drip. Who is in it is Enrollment records. */
export interface Sequence extends Envelope {
  description?: string;
  name: string;
  status: Status<"draft" | "active" | "paused" | "archived">;
  steps?: ({ campaign?: Ref<"campaign">; delay?: string; kind: "email" | "sms" | "call" | "task" | "wait" | "other"; name?: string; order: number; })[];
}

export type SequenceInput = Omit<Sequence, EnvelopeKey> & InputEnvelope;

export type SequenceWherePath =
  | "description"
  | "name"
  | "status"
  | "status.category"
  | "status.state"
  | "steps"
  | "steps.campaign"
  | "steps.campaign.id"
  | "steps.campaign.model"
  | "steps.delay"
  | "steps.kind"
  | "steps.name"
  | "steps.order"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A grant of read, and optionally comment, access to records, by ids or by filter, to someone outside the workspace: a link, an email, another workspace or the public. Compiles into Policies for a synthetic principal. */
export interface Share extends Envelope {
  expires_at?: string;
  /** link, email, workspace or public */
  grantee: Grantee;
  permissions: ("read" | "comment")[];
  /** by ids or by filter */
  scope: Scope;
  status: Status<"active" | "revoked">;
}

export type ShareInput = Omit<Share, EnvelopeKey> & InputEnvelope;

export type ShareWherePath =
  | "expires_at"
  | "grantee"
  | "grantee.kind"
  | "grantee.value"
  | "permissions"
  | "scope"
  | "scope.ids"
  | "scope.model"
  | "scope.where"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** How many of one Product are on hand at one location. One record per Product per location; a Product with none is not tracked. */
export interface StockLevel extends Envelope {
  /** a warehouse, shop or stockroom, as a short stable name */
  location: string;
  product: Ref<"product">;
  /** units on hand */
  quantity: string;
}

export type StockLevelInput = Omit<StockLevel, EnvelopeKey> & InputEnvelope;

export type StockLevelWherePath =
  | "location"
  | "product"
  | "product.id"
  | "product.model"
  | "quantity"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A recurring agreement to bill (receivable) or be billed (payable) for Prices, period after period. Each period's charge is an Invoice that points back at it. */
export interface Subscription extends Envelope {
  /** scheduled end; when set the subscription does not renew */
  cancel_at?: string;
  /** when the cancellation was asked for, which is before ended_at when it runs to the end of a period */
  cancelled_at?: string;
  /** the period being billed now, or the period of the item that renews next when items differ; usually absent while pending */
  current_period?: Period;
  /** who subscribes; required on a receivable, absent on a payable */
  customer?: Ref<"customer">;
  /** receivable = our customer; payable = a vendor we pay */
  direction: "receivable" | "payable";
  /** discounts in force, so what the subscriber pays can be read without their invoices */
  discounts?: { amount?: Money; code?: string; item?: string; name: string; percent?: string; period?: Period; }[];
  ended_at?: string;
  items: { current_period?: Period; key?: string; price: Ref<"price">; quantity: string; }[];
  /** the customer's PO or reference, copied onto generated invoices */
  reference?: string;
  started_at?: string;
  status: Status<"pending" | "trialing" | "active" | "past_due" | "paused" | "cancelled">;
  /** the vendor; required on a payable, absent on a receivable */
  supplier?: Ref<"organization" | "person">;
  trial_end?: string;
}

export type SubscriptionInput = Omit<Subscription, EnvelopeKey> & InputEnvelope;

export type SubscriptionWherePath =
  | "cancel_at"
  | "cancelled_at"
  | "current_period"
  | "current_period.end"
  | "current_period.start"
  | "customer"
  | "customer.id"
  | "customer.model"
  | "direction"
  | "discounts"
  | "discounts.amount"
  | "discounts.amount.amount"
  | "discounts.amount.currency"
  | "discounts.code"
  | "discounts.item"
  | "discounts.name"
  | "discounts.percent"
  | "discounts.period"
  | "discounts.period.end"
  | "discounts.period.start"
  | "ended_at"
  | "items"
  | "items.current_period"
  | "items.current_period.end"
  | "items.current_period.start"
  | "items.key"
  | "items.price"
  | "items.price.id"
  | "items.price.model"
  | "items.quantity"
  | "reference"
  | "started_at"
  | "status"
  | "status.category"
  | "status.state"
  | "supplier"
  | "supplier.id"
  | "supplier.model"
  | "trial_end"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A label that works the same on every record: a namespaced slug with a display name, a colour and a description. The envelope's tags[] holds slugs that resolve to Tag records. */
export interface Tag extends Envelope {
  /** model names this tag is meant for; absent means any */
  applies_to?: string[];
  /** #RRGGBB */
  color?: string;
  description?: string;
  /** the display form; may carry case and spaces */
  name: string;
  /** none = workspace-local; sys, a pack name and a source name are reserved */
  namespace?: string;
  /** lowercase segments joined by / */
  slug: string;
}

export type TagInput = Omit<Tag, EnvelopeKey> & InputEnvelope;

export type TagWherePath =
  | "applies_to"
  | "color"
  | "description"
  | "name"
  | "namespace"
  | "slug"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A unit of work with a status, a priority, assignees and a due date. It nests under a parent Task and belongs to one Project. */
export interface Task extends Envelope {
  about?: Ref[];
  assignees?: Ref<"member">[];
  completed_at?: string;
  description?: string;
  /** set only when the source has a time of day */
  due_at?: string;
  due_on?: string;
  parent?: Ref<"task">;
  priority?: "urgent" | "high" | "normal" | "low";
  project?: Ref<"project">;
  status: Status<"open" | "in_progress" | "done" | "cancelled">;
  title: string;
}

export type TaskInput = Omit<Task, EnvelopeKey> & InputEnvelope;

export type TaskWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "assignees"
  | "assignees.id"
  | "assignees.model"
  | "completed_at"
  | "description"
  | "due_at"
  | "due_on"
  | "parent"
  | "parent.id"
  | "parent.model"
  | "priority"
  | "project"
  | "project.id"
  | "project.model"
  | "status"
  | "status.category"
  | "status.state"
  | "title"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A named tax percentage applied to invoice lines (VAT 20%, GST 5%, a state sales tax), referenced by Products and Invoice lines. */
export interface TaxRate extends Envelope {
  active: boolean;
  description?: string;
  name: string;
  /** percent: 20 means 20% */
  rate: string;
}

export type TaxRateInput = Omit<TaxRate, EnvelopeKey> & InputEnvelope;

export type TaxRateWherePath =
  | "active"
  | "description"
  | "name"
  | "rate"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A named group of Members that work is assigned to. */
export interface Team extends Envelope {
  description?: string;
  members?: Ref<"member">[];
  name: string;
}

export type TeamInput = Omit<Team, EnvelopeKey> & InputEnvelope;

export type TeamWherePath =
  | "description"
  | "members"
  | "members.id"
  | "members.model"
  | "name"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** A request for help from a Person, owned by the team until it is solved. The conversation is Messages about it; internal notes are Notes about it. */
export interface Ticket extends Envelope {
  about?: Ref[];
  assignee?: Ref<"member">;
  /** how the request arrived; the same values as Message's channel */
  channel?: "email" | "chat" | "sms" | "phone" | "web" | "social" | "api" | "push" | "other";
  /** the Customer the request is for, when the requester is one or works at one */
  customer?: Ref<"customer">;
  /** the request as written; importers copy the first inbound message when the source has no description */
  description?: string;
  due_at?: string;
  priority?: "urgent" | "high" | "normal" | "low";
  /** who asked and who you reply to: a User of the product, or a Person */
  requester: Ref<"person" | "user">;
  /** first time status became solved or closed */
  resolved_at?: string;
  status: Status<"new" | "open" | "pending" | "on_hold" | "solved" | "closed">;
  subject: string;
  team?: Ref<"team">;
}

export type TicketInput = Omit<Ticket, EnvelopeKey> & InputEnvelope;

export type TicketWherePath =
  | "about"
  | "about.id"
  | "about.model"
  | "assignee"
  | "assignee.id"
  | "assignee.model"
  | "channel"
  | "customer"
  | "customer.id"
  | "customer.model"
  | "description"
  | "due_at"
  | "priority"
  | "requester"
  | "requester.id"
  | "requester.model"
  | "resolved_at"
  | "status"
  | "status.category"
  | "status.state"
  | "subject"
  | "team"
  | "team.id"
  | "team.model"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** An account in your own product: who can use what you sell, under what username and email, in what state and with what roles. The users table of a SaaS product, ready to use and to extend. */
export interface User extends Envelope {
  /** who pays for this user: their own Customer, or the Customer of the account they belong to */
  customer?: Ref<"customer">;
  /** the address they sign in with; unique, lower case */
  email?: string;
  /** true once they have proved the address is theirs */
  email_verified?: boolean;
  /** when they last did anything in the product */
  last_seen_at?: string;
  /** when they last signed in */
  last_sign_in_at?: string;
  /** BCP 47; the OIDC locale claim */
  locale?: string;
  /** their name; full is what the product shows */
  name?: Name;
  /** the company they use the product for */
  organization?: Ref<"organization">;
  /** the same human as a contact, when they are known as one */
  person?: Ref<"person">;
  /** E.164 when known */
  phone?: string;
  /** the URL of their profile picture */
  picture?: string;
  /** what they may do in the product, in the product's own words: admin, editor, viewer */
  roles?: string[];
  /** when the account was made in the product, which is not when this record was written */
  signed_up_at?: string;
  status: Status<"invited" | "active" | "suspended" | "deactivated">;
  /** IANA zone; the OIDC zoneinfo claim */
  timezone?: string;
  /** the handle they sign in or are shown as; unique, lower case */
  username?: string;
}

export type UserInput = Omit<User, EnvelopeKey> & InputEnvelope;

export type UserWherePath =
  | "customer"
  | "customer.id"
  | "customer.model"
  | "email"
  | "email_verified"
  | "last_seen_at"
  | "last_sign_in_at"
  | "locale"
  | "name"
  | "name.family"
  | "name.full"
  | "name.given"
  | "name.middle"
  | "name.nickname"
  | "name.prefix"
  | "name.suffix"
  | "organization"
  | "organization.id"
  | "organization.model"
  | "person"
  | "person.id"
  | "person.model"
  | "phone"
  | "picture"
  | "roles"
  | "signed_up_at"
  | "status"
  | "status.category"
  | "status.state"
  | "timezone"
  | "username"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

/** The tenant: one company or one person, holding exactly one of these records, its first. Holds the installed packs and the members, identities, policies, shares, tags and records. */
export interface Workspace extends Envelope {
  /** sign-in settings */
  auth?: { allowed_email_domains?: string[]; allowed_origins?: string[]; allowed_redirect_uris?: string[]; issuers?: ({ audience: string; claims?: { email?: string; email_verified?: string; name?: string; roles?: string; subject?: string; }; issuer: string; jwks_uri?: string; principal?: { auto_join?: boolean; kind: "end_user" | "member"; member_role_claim_values?: Record<string, unknown>; }; })[]; magic_link_from_name?: string; signup?: "open" | "invite_only"; };
  avatar?: Ref<"file">;
  kind?: "business" | "personal" | "platform";
  name: string;
  /** installed packs */
  packs: string[];
  /** URL-safe, unique per server or platform */
  slug: string;
  status: Status<"active" | "paused" | "suspended" | "deleted">;
}

export type WorkspaceInput = Omit<Workspace, EnvelopeKey> & InputEnvelope;

export type WorkspaceWherePath =
  | "auth"
  | "auth.allowed_email_domains"
  | "auth.allowed_origins"
  | "auth.allowed_redirect_uris"
  | "auth.issuers"
  | "auth.issuers.audience"
  | "auth.issuers.claims"
  | "auth.issuers.claims.email"
  | "auth.issuers.claims.email_verified"
  | "auth.issuers.claims.name"
  | "auth.issuers.claims.roles"
  | "auth.issuers.claims.subject"
  | "auth.issuers.issuer"
  | "auth.issuers.jwks_uri"
  | "auth.issuers.principal"
  | "auth.issuers.principal.auto_join"
  | "auth.issuers.principal.kind"
  | "auth.issuers.principal.member_role_claim_values"
  | "auth.magic_link_from_name"
  | "auth.signup"
  | "avatar"
  | "avatar.id"
  | "avatar.model"
  | "kind"
  | "name"
  | "packs"
  | "slug"
  | "status"
  | "status.category"
  | "status.state"
  | "id"
  | "owner"
  | "tags"
  | "identifiers"
  | "identifiers.system"
  | "identifiers.value"
  | "created_at"
  | "updated_at"
  | "created_by.id"
  | "updated_by.id"
  | `ext.${string}`;

export interface ModelMap {
  account: { record: Account; input: AccountInput; where: AccountWherePath };
  audience: { record: Audience; input: AudienceInput; where: AudienceWherePath };
  audience_member: { record: AudienceMember; input: AudienceMemberInput; where: AudienceMemberWherePath };
  bank_transaction: { record: BankTransaction; input: BankTransactionInput; where: BankTransactionWherePath };
  campaign: { record: Campaign; input: CampaignInput; where: CampaignWherePath };
  collection: { record: Collection; input: CollectionInput; where: CollectionWherePath };
  consent: { record: Consent; input: ConsentInput; where: ConsentWherePath };
  customer: { record: Customer; input: CustomerInput; where: CustomerWherePath };
  deal: { record: Deal; input: DealInput; where: DealWherePath };
  document: { record: Document; input: DocumentInput; where: DocumentWherePath };
  enrollment: { record: Enrollment; input: EnrollmentInput; where: EnrollmentWherePath };
  event: { record: Event; input: EventInput; where: EventWherePath };
  expense: { record: Expense; input: ExpenseInput; where: ExpenseWherePath };
  file: { record: File; input: FileInput; where: FileWherePath };
  fulfillment: { record: Fulfillment; input: FulfillmentInput; where: FulfillmentWherePath };
  identity: { record: Identity; input: IdentityInput; where: IdentityWherePath };
  import_run: { record: ImportRun; input: ImportRunInput; where: ImportRunWherePath };
  invoice: { record: Invoice; input: InvoiceInput; where: InvoiceWherePath };
  journal_entry: { record: JournalEntry; input: JournalEntryInput; where: JournalEntryWherePath };
  member: { record: Member; input: MemberInput; where: MemberWherePath };
  message: { record: Message; input: MessageInput; where: MessageWherePath };
  note: { record: Note; input: NoteInput; where: NoteWherePath };
  order: { record: Order; input: OrderInput; where: OrderWherePath };
  order_return: { record: OrderReturn; input: OrderReturnInput; where: OrderReturnWherePath };
  organization: { record: Organization; input: OrganizationInput; where: OrganizationWherePath };
  payment: { record: Payment; input: PaymentInput; where: PaymentWherePath };
  person: { record: Person; input: PersonInput; where: PersonWherePath };
  pipeline: { record: Pipeline; input: PipelineInput; where: PipelineWherePath };
  policy: { record: Policy; input: PolicyInput; where: PolicyWherePath };
  price: { record: Price; input: PriceInput; where: PriceWherePath };
  product: { record: Product; input: ProductInput; where: ProductWherePath };
  project: { record: Project; input: ProjectInput; where: ProjectWherePath };
  sequence: { record: Sequence; input: SequenceInput; where: SequenceWherePath };
  share: { record: Share; input: ShareInput; where: ShareWherePath };
  stock_level: { record: StockLevel; input: StockLevelInput; where: StockLevelWherePath };
  subscription: { record: Subscription; input: SubscriptionInput; where: SubscriptionWherePath };
  tag: { record: Tag; input: TagInput; where: TagWherePath };
  task: { record: Task; input: TaskInput; where: TaskWherePath };
  tax_rate: { record: TaxRate; input: TaxRateInput; where: TaxRateWherePath };
  team: { record: Team; input: TeamInput; where: TeamWherePath };
  ticket: { record: Ticket; input: TicketInput; where: TicketWherePath };
  user: { record: User; input: UserInput; where: UserWherePath };
  workspace: { record: Workspace; input: WorkspaceInput; where: WorkspaceWherePath };
}

export const modelNames = [
  "account",
  "audience",
  "audience_member",
  "bank_transaction",
  "campaign",
  "collection",
  "consent",
  "customer",
  "deal",
  "document",
  "enrollment",
  "event",
  "expense",
  "file",
  "fulfillment",
  "identity",
  "import_run",
  "invoice",
  "journal_entry",
  "member",
  "message",
  "note",
  "order",
  "order_return",
  "organization",
  "payment",
  "person",
  "pipeline",
  "policy",
  "price",
  "product",
  "project",
  "sequence",
  "share",
  "stock_level",
  "subscription",
  "tag",
  "task",
  "tax_rate",
  "team",
  "ticket",
  "user",
  "workspace",
] as const;

export type ModelName = keyof ModelMap;
