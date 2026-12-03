# Masti Masala Pro — Fresh Firebase Build

Black-and-gold mobile-first social app foundation.

## Included
- Responsive black-and-gold interface
- Firebase Email/Password signup and login
- Auth-aware member dashboard
- Firestore community messaging with live updates
- Firestore security rules for messages and member profiles
- GitHub Pages deployment workflow

## Firebase setup
1. In the NEW Firebase project, add a Web App and copy its web configuration.
2. Paste the values into `firebase-config.js`. Never put an Admin SDK service-account key in browser code.
3. In Firebase Authentication → Sign-in method, enable Email/Password.
4. Create a Cloud Firestore database.
5. Publish the rules from `firestore.rules` in Firestore → Rules.
6. The GitHub Actions workflow deploys the static site to GitHub Pages when Pages is enabled for the repository.

## Not active yet
Voice/video calling needs WebRTC signaling and TURN infrastructure. Coin purchases need secure server-side payment verification and a transaction ledger. Admin functions need server-side role enforcement and audit logs. This is a working foundation, not yet a finished production social network or Play Store AAB.
