# Masti Masala Pro — Hosts agency commission foundation

Mobile-first black-and-gold Firebase social app foundation.

## Included
- Firebase Email/Password signup and login
- Community messaging, private one-to-one member chat, and editable member profile
- Like / Like Me / Follow discovery with profile cards and quick call shortcuts
- Host agency application (live hosting / gifts)
- Host earnings view backed by an immutable earnings ledger
- Payout request submission
- GitHub Pages deployment workflow

## Proposed video-only calling rates (not yet billed)

| Host tier | Video (Gems/min) |
|---|---:|
| Normal | 2,500 |
| Premium | 4,000 |
| VIP | 7,000 |

There is no separate voice-only calling service. Proposed revenue split on eligible, verified host gift revenue: host 70%, agency 30%. These are display rates only; no Gems are deducted and no earnings are credited until secure wallet ledger, gift purchase/spend verification, explicit user consent, server-side settlement, refund handling, and payout reconciliation are implemented. Missed/rejected calls must not be billed.

## Proposed virtual gifts (not yet active)

| Gift | Value |
|---|---:|
| Rose | 10 Gems |
| Heart | 50 Gems |
| Crown | 200 Gems |

## Proposed Gems recharge catalogue (not yet live)

| Gems | Proposed price (INR) | Label |
|---:|---:|---|
| 4,000 | ₹99 | Starter |
| 8,100 | ₹200 | Popular |
| 20,200 | ₹499 | Silver |
| 40,500 | ₹999 | Gold |
| 81,000 | ₹1,999 | Platinum |
| 202,500 | ₹4,999 | Diamond VIP |

These are proposed display prices only. Recharge buttons remain disabled until Google Play Billing products, secure purchase-token verification, refund handling, and a trusted wallet ledger are implemented. Do not credit Gems from client-side actions.

## Selected host commission split
- Host / worker: **70%**
- Agency: **30%**
- Applies to eligible host earnings after verification and admin approval.
- This is the requested proposed rate. It is not active for actual payments until the trusted admin configures and publishes it.

## Firestore data model
- `agencyApplications/{uid}`: host applications, initially pending
- `commissionSettings/default`: trusted admin-managed rate configuration
- `workSubmissions/{id}`: host work evidence awaiting review
- `earningsLedger/{id}`: immutable approved earnings records
- `payoutRequests/{id}`: payout requests, manually reviewed

## Required secure activation
1. Publish the current `firestore.rules` in Firebase Console → Firestore Database → Rules.
2. Publish `firestore.indexes.json` using Firebase CLI (`firebase deploy --only firestore:indexes`) or add the listed composite indexes in Firebase Console. Private chat and like/follow lists require these indexes.
3. Admin-only operations require Firebase Authentication custom claim `admin: true`. Set it only from a protected Admin SDK environment; never trust a client-editable role.
4. From a trusted admin/server environment, create `commissionSettings/default` with:
   `{ "rates": { "hostWorkerPercent": 70, "hostAgencyPercent": 30 }, "currency": "INR", "version": 1 }`
5. Trusted server logic must verify host activity/gifts, prevent duplicate credits, calculate the 70/30 split, and create immutable ledger entries. Client code must never credit earnings or approve work.
6. Verify payout balance and identity, then manually pay and reconcile requests until a compliant payment provider and backend are integrated.

## Not production-ready yet
The website currently provides private member messaging, community messaging, profile discovery, likes/follows, host application and earnings/payout-request screens. It does not yet have a secure admin approval dashboard, automated gift revenue verification, server-side commission calculation, automatic payouts, or an integrated payment provider. No real money should be promised or paid based only on client-submitted data. One-to-one voice/video has a WebRTC signalling prototype and still requires TURN infrastructure and device-to-device testing. Group voice rooms, public live streaming, random matching, verified wallets, Play Billing and game backends are not production-enabled. Android AAB/Play Store release remains separate work.

Never collect UPI PINs, OTPs, passwords, or card credentials. Complete applicable legal, tax, age-safety, privacy, and payment-provider checks before launching paid host work.

## Latest repair and remaining activation steps

The WebRTC call flow now queues remote ICE candidates until the remote session description is ready, reports connection failures more clearly, and handles remote tracks more defensively. The Firestore ICE-candidate subcollection rules now authorize access using the parent call document. These rule changes must still be published to the Firebase project before they take effect.

### Publish the updated Firebase rules

1. Open Firebase Console → your `masti-masala-pro-199fd` project → Firestore Database → Rules.
2. Replace the rules with the repository's current `firestore.rules` and select **Publish**.
3. Open Firestore Database → Indexes and create any composite indexes listed in `firestore.indexes.json` (or deploy them with Firebase CLI).
4. If using Firebase CLI from a trusted computer with the correct project selected, run: `firebase deploy --only firestore:rules,firestore:indexes`.

### Important launch blockers

- Video calls still use a public STUN server only. A TURN relay with authenticated, preferably short-lived credentials is needed for reliable calls across restrictive mobile networks. Do not put a permanent TURN secret in browser code.
- Supabase profile-photo upload requires the Firebase third-party auth provider to be configured in Supabase and the SQL in `supabase/profile-photo-storage.sql` to be run.
- Random matching, public live streaming, group voice rooms, verified Gems wallet, real-money purchases, automatic payouts, and a production admin approval backend are not yet production-enabled.
- The Android workflow creates build artifacts when successful. A Play Store release still needs a properly signed AAB, Play Console setup, privacy/safety review, and device testing.

A JavaScript preflight check now runs before GitHub Pages and Android builds to catch duplicate declarations and syntax errors before deployment.
