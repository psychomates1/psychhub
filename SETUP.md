# PSYCHHUB — Supabase implementation pack

Target project: `https://ixjsuzufxarrwopiqznf.supabase.co`

## What this pack contains
- `supabase/psychhub-setup.sql`: tables, profile/role creation trigger, RLS policies and three storage buckets.
- `js/live-resources.js`: current student login/upload module with password-reset flow.
- `js/community.js`: current community module with private report submission.
- `js/admin-moderation.js`: admin-only report queue extension.

## Important limitation
The GitHub connection available in this session can read the repository but GitHub rejected file creation with HTTP 403. These files are prepared, but they have **not** been committed or deployed. Upload/replace them in the `psychomates1/psychhub` repository yourself, or grant the GitHub connection write access.

## Step 1 — Back up
Download a ZIP of the current GitHub repository before replacing anything.

## Step 2 — Run the database setup
1. Open the Supabase project whose URL is `https://ixjsuzufxarrwopiqznf.supabase.co`.
2. Open SQL Editor and create a new query.
3. Paste and run `supabase/psychhub-setup.sql`.
4. If SQL reports a conflict caused by an older custom schema or old RLS policies, stop and inspect the existing table definitions/policies before retrying. Do not delete existing data to force it through.

## Step 3 — Create the first admin
1. In PSYCHHUB, create a student account using the email that should own the admin account.
2. Confirm the email if Supabase email confirmation is enabled.
3. In Supabase SQL Editor, replace the email below with that exact address and run:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where lower(email) = lower('YOUR_ADMIN_EMAIL')
on conflict (user_id) do update set role = 'admin';
```

Only do this for an account you control. Do not expose the service-role key.

## Step 4 — Supabase Auth URLs
In Authentication → URL Configuration:
- Site URL: `https://psychomates1.github.io`
- Add redirect URL: `https://psychomates1.github.io/psychhub/**`
- Add your local development URL only if you use one.

Keep email confirmation enabled for public student registration. For production, configure an SMTP provider so verification and reset emails are reliably delivered.

## Step 5 — Upload the JavaScript files
Replace these existing files in the GitHub repository:
- `js/live-resources.js`
- `js/community.js`

Add this new file:
- `js/admin-moderation.js`

Then add this line to `admin.html`, immediately before `</body>`:

```html
<script type="module" src="./js/admin-moderation.js"></script>
```

GitHub Pages will deploy the commit automatically.

## Step 6 — Test
1. Register a new student account and confirm the email.
2. Sign in; save a profile; upload a small PDF.
3. Confirm the student sees the submission as `PENDING`.
4. Sign in to `/psychhub/admin.html` with the admin account.
5. Confirm the submission appears; approve it.
6. Confirm the resource appears in the public catalogue and its file opens via a short-lived signed URL.
7. Submit a community post; approve it in Admin Desk; confirm it appears publicly.
8. Report the post from a second student account; confirm the report appears in the admin report queue.
9. Test password reset.

## Security notes
- The publishable key in `supabase-config.js` is intended for browser use. Never put a `service_role` or secret key in GitHub.
- Admin status is determined from `user_roles` and enforced by database RLS, not merely by hiding UI.
- `student-uploads` and `study-resources` are private buckets. Public resource files are accessed through signed URLs.
- The case-study catalogue in `js/case-studies.js` is currently static educational content; this pack does not replace or delete those 50 cases.
- Existing RLS policies not created by this setup are not automatically removed. Before launch, inspect Supabase Policies and ensure there are no older permissive policies that bypass the intended restrictions.
