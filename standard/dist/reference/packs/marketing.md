# Marketing

Audiences and who is in them, consent to be contacted, campaigns, and sequences with the people going through them.

Packs are versioned with the standard, currently 0.2.0. Each model below has its own version.

## Models

| Model | Version | Description |
|---|---|---|
| [Audience](../models/audience) | v1 | A named group of People that Campaigns are sent to: a list, a segment, or a topic people can opt in to or out of. |
| [Audience member](../models/audience_member) | v1 | One Person's place in one Audience, with the time they joined. |
| [Campaign](../models/campaign) | v1 | One send to one or more Audiences on a channel: a newsletter, an announcement, a text blast, or one step of a Sequence. |
| [Consent](../models/consent) | v1 | Whether a Person may be sent marketing on one channel, for everything or for one Audience, with when and how they opted in or out. |
| [Enrollment](../models/enrollment) | v1 | One Person's run through one Sequence: when they entered, where it stands, and when and how it ended. |
| [Sequence](../models/sequence) | v1 | An ordered series of steps a Person goes through one at a time: an outbound cadence of emails, calls and tasks, a welcome series, a drip. |

## Extensions

Fields this pack adds to other models.

### [Consent](../models/consent)

| Extension | Type | Notes |
|---|---|---|
| `ext.marketing.purpose` | enum(marketing\|transactional) | What kind of messages the Consent covers when a source keeps the two apart. Absent means marketing. |

### [Enrollment](../models/enrollment)

| Extension | Type | Notes |
|---|---|---|
| `ext.marketing.current_step` | int | The order of the Sequence step the Person is waiting on or last received. |

### [Message](../models/message)

| Extension | Type | Notes |
|---|---|---|
| `ext.marketing.bounce` | enum(hard\|soft) | Why an outbound message was not delivered: hard = the address is permanently unreachable, which also calls for a Consent with status suppressed; soft = a temporary failure. |
| `ext.marketing.clicked_at` | datetime | When the recipient first followed a link in an outbound message, as the sending tool reported it. |
| `ext.marketing.opened_at` | datetime | When the recipient first opened an outbound message, as the sending tool reported it. Tools count opens differently, and a mail client's privacy proxy can record one that no person made. |

### [Person](../models/person)

| Extension | Type | Notes |
|---|---|---|
| `ext.marketing.acquisition` | object | How this person first arrived, following the UTM convention: an object { source, medium, campaign, referrer } of strings. First touch only; it is set once and not overwritten by later visits. |
