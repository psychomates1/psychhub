PSYCHHUB PHASE 9 — FINAL HARDENING PACKAGE

Start here: PHASE-9-LAUNCH-READINESS.txt

This package reduces unnecessary community author-id selection and adds noindex metadata to admin.html. It also includes the full security review and launch test matrix.

DEPLOY
1. Back up the current GitHub repository and Supabase database first.
2. Extract this ZIP.
3. Open psychhub-refined.
4. Upload the CONTENTS of psychhub-refined to the repository root (not the containing folder).
5. Commit and wait for GitHub Pages to deploy.
6. Complete the live Supabase policy and test matrix before inviting students.

IMPORTANT
This is a static-site hardening and launch-readiness package, not a security certification. The frontend publishable key is expected to be public; secret/service_role keys must never be exposed. Live Supabase RLS/Storage behaviour has not been tested by this package.
