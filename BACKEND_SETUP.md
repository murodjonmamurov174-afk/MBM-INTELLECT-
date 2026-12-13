# MBM INTELLECT — Backend setup

The public GitHub Pages site is a static front end. This repository now includes the first secure database schema for a real backend.

## Stage 1: create the database
1. Create a Supabase project at https://supabase.com/dashboard.
2. Save the database password privately. Never send it in chat.
3. Open SQL Editor in the new project.
4. Copy all of `supabase/schema.sql`, run it, and confirm there are no errors.
5. In Project Settings → API, copy the Project URL and the publishable/anon key. These are intended for browser use when Row Level Security is enabled. Never expose the service_role key.

## What the schema provides
- User profiles linked to Supabase Auth.
- Private service requests for the three MBM service categories.
- A read-only-to-user financial ledger.
- Row Level Security policies so users can only read their own records.
- No client-side ability to mint balance or fabricate payments.

## Important
No payment provider, real deposits/withdrawals, AI inference, or production backend is active yet. Payment verification and ledger writes must be implemented in trusted server-side functions. Do not enter real customer data until those services and privacy/security controls are reviewed.
