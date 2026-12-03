# Masti Masala Pro — Hosts agency commission foundation

Mobile-first black-and-gold Firebase social app foundation.

## Included
- Firebase Email/Password signup and login
- Community messaging and editable member profile
- Host agency application (live hosting / gifts)
- Host earnings view backed by an immutable earnings ledger
- Payout request submission
- GitHub Pages deployment workflow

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
2. Admin-only operations require Firebase Authentication custom claim `admin: true`. Set it only from a protected Admin SDK environment; never trust a client-editable role.
3. From a trusted admin/server environment, create `commissionSettings/default` with:
   `{ "rates": { "hostWorkerPercent": 70, "hostAgencyPercent": 30 }, "currency": "INR", "version": 1 }`
4. Trusted server logic must verify host activity/gifts, prevent duplicate credits, calculate the 70/30 split, and create immutable ledger entries. Client code must never credit earnings or approve work.
5. Verify payout balance and identity, then manually pay and reconcile requests until a compliant payment provider and backend are integrated.

## Not production-ready yet
The website currently provides host application and earnings/payout-request screens. It does not yet have a secure admin approval dashboard, automated gift revenue verification, server-side commission calculation, automatic payouts, or an integrated payment provider. No real money should be promised or paid based only on client-submitted data. Voice/video requires WebRTC signaling and TURN infrastructure. Android AAB/Play Store release remains separate work.

Never collect UPI PINs, OTPs, passwords, or card credentials. Complete applicable legal, tax, age-safety, privacy, and payment-provider checks before launching paid host work.
