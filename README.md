# DeskMate — One Campus, All Knowledge

DeskMate is a responsive academic resource-sharing platform for college students of every department. Notes, previous-year question papers, presentations, assignments, practical records and references live in one moderated library that students can search in seconds.

The interface is a premium white-and-navy SaaS design with purple accents, Lucide icons, Framer Motion transitions, light/dark themes and a fully responsive dashboard.

---

## Highlighted features

- **Instant search** — Ctrl / ⌘ + K palette with debounced suggestions, plus a deep-linkable library with filters for department, semester, subject, unit, topic, academic year and material type.
- **Student workspace** — personalised dashboard, fresh uploads, trending materials, subject shortcuts, recent history, saved documents and download history.
- **Secure material handling** — previews and downloads use short-lived signed URLs from a **private** storage bucket; every download is recorded.
- **Moderated uploads** — students and staff submit files with full metadata; nothing appears publicly until a moderator or admin approves it.
- **Admin control room** — statistics, upload activity, department/category breakdowns, moderation queue with notes, student reports and role management.
- **Department catalog** — Admin-managed departments, semesters and subjects (UG → 6 semesters, PG → 4).
- **Real auth** — college-email validation, email verification, password reset, role-based routes, secure sessions and rate limiting.
- **Demo mode** — without Supabase keys the app runs on a realistic, clearly labelled sample workspace stored in the browser.

### Sample data vs verified resources

Every material carries `is_sample` and `is_verified` flags. Sample resources show a **Sample** badge; approved resources show a **Verified** badge. The dashboard and library keep the distinction visible so evaluation data is never mistaken for real campus content.

The demo library ships with **genuine, openly licensed study documents** — real lecture notes, exams and assignments from MIT OpenCourseWare, NIST publications, US EPA handouts, Project Gutenberg editions and one arXiv paper — one for every seeded material (34 files across all 12 departments). The per-material source is shown in each document's description and stored in `src/lib/sampleFiles.ts`.

| Source | Licence | Used for |
| --- | --- | --- |
| MIT OpenCourseWare — courses 6.006, 6.046J, 6.034, 6.857, 6.867, 6.092, 6.828, 6.033, 6.0001, 15.501, 15.518, 15.810, 15.902, 18.100B, 18.335J, 8.04, 8.07, 5.12 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) | CS, IT, commerce, management, mathematics, physics, chemistry |
| NIST SP 800-146, SP 800-190, SP 1500-1, SP 1500-4 | US Government work (public domain) | Cloud computing, containers, big data |
| US EPA — 12 Principles of Green Chemistry | US Government work (public domain) | Green chemistry |
| Project Gutenberg eBooks #7164 (Gitanjali), #219 (Heart of Darkness) | Public domain | English literature |
| arXiv 2201.03299 — survey of CNN regularization methods | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Deep learning |

All MIT OpenCourseWare documents are © MIT and redistributed unmodified with attribution under CC BY-NC-SA 4.0 for this non-commercial showcase.

---

## Technology

| Layer | Choice |
| --- | --- |
| UI | React 18 + TypeScript (strict) + Vite 5 |
| Styling | Tailwind CSS 3 with CSS-variable theming, light/dark mode |
| Motion | Framer Motion |
| Icons | Lucide React |
| Routing | React Router 6 |
| Auth & database | Supabase Auth + PostgreSQL |
| File storage | Private Supabase Storage bucket (`materials`) |
| Hosting | Vercel |

### Backend modes

| Mode | When | Behaviour |
| --- | --- | --- |
| `supabase` | `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set | Real Supabase Auth, PostgreSQL and private storage |
| `demo` | Keys are missing | Seeded workspace persisted in `localStorage`, labelled “Demo” in the UI |

The mode is chosen automatically in [`src/lib/supabase.ts`](src/lib/supabase.ts); every screen reads through the same adapter in [`src/lib/api.ts`](src/lib/api.ts), so UI behaviour is identical.

---

## Quick start

Requirements: **Node.js 20+** and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. With no `.env` file the app starts in **Demo Mode**.

### Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@deskmate.edu` | `Student@123` |
| Moderator | `moderator@deskmate.edu` | `Moderator@123` |
| Admin | `admin@deskmate.edu` | `DeskMate@123` |

Demo OTP for signup / password reset: **424242**. Demo data can be reset from **Profile & Settings → Demo controls**.

### NPM scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server on port 5173 |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Strict TypeScript check only |

---

## Connecting Supabase (live mode)

1. **Create a project** at [supabase.com](https://supabase.com).
2. **Run the schema** — open *SQL Editor*, paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and run it. It creates:
   - enums, tables, foreign keys, check constraints and indexes;
   - RLS policies for every table;
   - the private `materials` bucket and storage policies;
   - triggers (`handle_new_user`, role protection, referential validation);
   - RPCs `record_download` and `record_view`;
   - 12 starter departments, their semesters and starter subjects.
3. **Copy the API credentials** from *Project Settings → API* into `.env`:

```bash
cp .env.example .env
```

```dotenv
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_ALLOWED_EMAIL_DOMAINS=.edu,.edu.in,.ac.in
```

> Only the **anon public** key belongs in the browser. Never ship the service-role key. Passwords are hashed by Supabase Auth and never stored by DeskMate.

4. **Auth settings** — in *Authentication → URL Configuration* set:
   - Site URL: `http://localhost:5173` (and your production URL later)
   - Redirect URLs: `http://localhost:5173/login`, `http://localhost:5173/reset-password`, plus the production equivalents.

   Email confirmation is optional. When enabled, students must confirm their college address before signing in (the `handle_new_user` trigger mirrors the confirmation into `profiles.email_verified`).

5. **Create staff** — register the admin account normally, then promote it once:

```sql
update public.profiles set role = 'admin'     where email = 'admin@yourcollege.edu';
update public.profiles set role = 'moderator' where email = 'moderator@yourcollege.edu';
```

6. Restart `npm run dev`. The sidebar badge switches from **Demo** to **Live**.

### Database at a glance

`profiles` links 1:1 to `auth.users`. `departments → semesters → subjects` form the catalog. `materials` references all three plus the uploader. `bookmarks`, `downloads`, `reports` and `moderation_logs` all reference `materials` (and the acting profile) with cascading cleanup. Composite indexes cover search, status and history queries, and a GIN index supports full-text queries.

### Security model

- **Row Level Security on every table.** Approved materials are public; pending/rejected material is visible only to its uploader and staff.
- **Private storage.** The `materials` bucket is not public. Previews and downloads create signed URLs; unauthenticated users receive nothing.
- **Role protection.** A trigger blocks role changes unless the caller is an admin; email, student ID and verification flag are locked for non-admins.
- **Auth trigger.** Profiles are created by `handle_new_user`, so clients cannot insert a profile with an elevated role.
- **History isolation.** Bookmarks, downloads and reports are readable only by their owner; staff can audit.
- **Rate limiting.** Sign-in, signup, password reset and uploads are throttled client-side ([`src/lib/rateLimit.ts`](src/lib/rateLimit.ts)). For internet-facing deployments, also enable Supabase Auth rate limits (and optionally a serverless rate-limit layer).
- **Moderation required.** New uploads always enter as `pending`; the insert policy enforces that status and forbids self-verification.

---

## Upload & moderation flow

1. Signed-in student uploads a PDF / PPT / PPTX / DOC / DOCX (≤ 25 MB) with title, department, semester, subject, unit, topic, year, category and tags.
2. The file goes to `materials/{userId}/{timestamp}-{slug}.{ext}`; the row is inserted as **pending**.
3. Student sees it in **My Uploads** with an “In review” badge (visible only to them).
4. A moderator opens **Moderation Queue → Preview & review**, inspects the secure preview, adds a note and approves or rejects.
5. Approval publishes the material with a **Verified** badge and writes a `moderation_logs` entry. Rejections require a note that the uploader can see.

Reports work in reverse: any student flags a material from its detail page; moderators resolve or dismiss reports; admins may remove the material entirely.

---

## Project structure

```
src/
  components/
    layout/        App shell, sidebar, topbar, page header, guards
    materials/     Material cards and secure preview pane
    search/        Command palette (Ctrl/⌘ K)
    ui/            Buttons, fields, modals, toasts, badges, skeletons
  context/         Auth + theme providers
  lib/             api adapter, Supabase client, demo seed, types, utils,
                   rate limiter, material actions, recent history
  pages/
    auth/          Login, register, verify, forgot/reset password
    admin/         Overview, moderation, reports, students, catalog
    ...            Dashboard, library, detail, upload, bookmarks,
                   my uploads, downloads, profile, 404
supabase/schema.sql  Full database + RLS + storage + seed
public/samples/      Curated open-license PDFs used by demo seeds (see Sample data section)
```

---

## Deploying to Vercel

1. Push this repository to GitHub / GitLab.
2. In Vercel, **Add New → Project** and import the repo. Vite is auto-detected; [`vercel.json`](vercel.json) pins the build (`npm run build`) and SPA rewrites.
3. Add the environment variables from the table above for **Production** (and Preview if desired).
4. Deploy, then add the production URL to Supabase **Site URL / Redirect URLs**.
5. Verify: register with a college email, confirm the email, upload a PDF, approve it from a moderator account, then search and download it from a student account.

CLI alternative:

```bash
npm i -g vercel
vercel
vercel --prod
```

---

## Manual QA checklist

- [ ] Landing page, light/dark toggle, responsive breakpoints (mobile drawer, library filters modal).
- [ ] Register with an invalid email domain → rejected; valid `.edu` address → demo OTP `424242` (or Supabase confirmation email).
- [ ] Login as student / moderator / admin → each lands in the right workspace; protected routes redirect to `/login`.
- [ ] Search from the topbar (Ctrl/⌘ K) and library filters; copy/share a filtered URL and reload.
- [ ] Upload a PDF → appears in My Uploads as *In review* → approve as moderator → visible in library with *Verified*.
- [ ] Reject an upload with a note → uploader sees the rejection and note.
- [ ] Bookmark / unbookmark a material; refresh → state persists. Download → history grows (download count increments).
- [ ] Report a material → appears in moderator Reports → resolve/dismiss.
- [ ] Admin changes a role; students cannot access `/admin/students` or `/admin/catalog`.
- [ ] Profile update (name/department/semester) works; password reset completes.
- [ ] Dark mode, empty states, skeletons and toasts behave correctly.

---

## Roadmap — AI study tools (coming soon)

- Semantic search inside PDF contents, not just titles and metadata.
- Automatic summaries of long notes and lab records.
- “Ask your notes” question answering scoped to a subject.
- Important-topic detection from previous-year papers.
- AI-generated practice questions with answer outlines.

These are presented in-product as upcoming capabilities and are not wired to a model in this release.

---

## Branding

**DeskMate** is the only application name used across the site, logo, browser title, loading screen, authentication, dashboard, admin panel, footer and documentation. Tagline: *One Campus, All Knowledge.*
