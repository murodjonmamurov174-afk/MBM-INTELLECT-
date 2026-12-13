# MBM INTELLECT — Backend setup

## Files added
- `supabase/schema.sql`: database tables, profile creation trigger and Row Level Security.
- `supabase/client.js`: browser-side auth, request submission, request listing and posted-ledger reading helpers.
- `supabase-config.example.js`: safe configuration template.

## Required one-time setup
1. Create a Supabase project: https://supabase.com/dashboard.
2. Open SQL Editor and run the complete `supabase/schema.sql` file.
3. Copy `supabase-config.example.js` to the repository root as `supabase-config.js`.
4. Replace the two placeholders with the Project URL and publishable/anon key from Project Settings → API.
5. Do not use or publish the secret/service_role key. Do not commit real customer secrets.

## Security and current limits
- RLS restricts profiles, requests and ledger reads to the signed-in owner.
- Browser clients can create their own service requests but cannot create or edit ledger entries.
- A displayed balance must be calculated only from verified, posted ledger entries.
- Payment provider webhooks, server-side ledger posting, AI services, email verification policy and production monitoring are not configured yet.
- Do not collect real customer information until privacy notices, access controls and production security have been reviewed.
