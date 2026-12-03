# Masti Masala Pro

Mobile-first social app starter with Supabase email authentication and a basic community chat interface.

## Current build
- Responsive social app interface
- Supabase email/password sign-up and sign-in
- Authenticated community chat UI
- Profile, Calls and Wallet sections (feature placeholders)
- Database schema with row-level security in `supabase/schema.sql`

## Connect Supabase
1. In Supabase SQL Editor, run `supabase/schema.sql`.
2. In Supabase Authentication settings, enable Email sign-in and configure your deployed site URL.
3. Open `index.html` and replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` with the Project URL and anon/public key.
4. Never place the Supabase service_role key in browser code.

## Publish with GitHub Pages
Repository Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Not production-ready yet
Voice/video calling needs WebRTC signaling and TURN infrastructure. Coin purchases require a secure server-side payment integration, verified webhooks, ledger, refunds and compliance checks. Admin permissions must be enforced server-side with audit logs. Do not accept real payments or claim calls are live until these are implemented and tested.
