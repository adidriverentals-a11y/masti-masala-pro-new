# Masti Masala Pro — Firebase social + agency foundation

Mobile-first black-and-gold social app foundation.

## Working foundation
- Firebase Email/Password signup and login
- Auth-aware member dashboard
- Firestore community messaging
- Editable member profile
- Agency application for hosting, tasks, and referrals
- Worker earnings view backed by an immutable earnings ledger
- Payout request submission
- GitHub Pages deployment workflow

## Agency commission model
The selected model supports all three work categories: live hosting/gifts, tasks, and referrals. Commission is custom and must be configured by the agency owner/admin in Firestore at `commissionSettings/default`. The UI displays the configured rate; it does not invent or calculate payouts from unverified activity.

### Collections
- `agencyApplications/{uid}`: worker applications, initially pending
- `commissionSettings/default`: admin-managed rate configuration
- `workSubmissions/{id}`: worker-submitted evidence awaiting review
- `earningsLedger/{id}`: immutable approved earning records
- `payoutRequests/{id}`: worker payout requests, admin-settled

### Required security setup
1. Publish the current `firestore.rules` in Firebase Console → Firestore Database → Rules.
2. Admin-only operations require a Firebase Authentication custom claim `admin: true`. Do not use a client-editable profile field as an admin role.
3. Set custom claims only from a trusted Admin SDK environment (for example a protected Cloud Function or secure server). Never put a service-account key in this website.
4. Create `commissionSettings/default` from a trusted admin environment, for example:
   `{ "rates": { "hostingWorkerPercent": 80, "hostingAgencyPercent": 20, "tasksWorkerPercent": 80, "tasksAgencyPercent": 20, "referralsWorkerPercent": 80, "referralsAgencyPercent": 20 }, "currency": "INR" }`
   These are example rates only. Replace them with the agency's approved custom rates; each worker/agency pair must total 100.
5. Only trusted admin/server code may create `earningsLedger` entries after checking approved work, duplicate prevention, rate version, and calculation.
6. Payout requests are requests only. Verify balance, identity, applicable tax/legal requirements, and payment details before manually paying and marking settled.

## Important production gaps
This is not yet an automated payroll, payment processor, or full HiiClub clone. Secure commission calculation, work verification, admin review UI, audit logs, payout reconciliation, refunds/disputes, privacy/consent, age and safety controls, and a compliant payment provider need a trusted backend. Never collect UPI PINs, OTPs, passwords, or card credentials. Voice/video still needs WebRTC signaling and TURN infrastructure. Android AAB/Play Store release remains separate work.

## Firebase setup
- Enable Email/Password in Authentication.
- Create Cloud Firestore.
- Publish `firestore.rules`.
- Keep web config in `firebase-config.js`; never place Admin SDK secrets in client code.
