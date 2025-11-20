# AI Agency Landing – Product Spec

## 1. Overview
- **Purpose**: Showcase an AI-focused product studio, capture project leads, and power a lightweight CMS so the team can publish Indonesian-language insights without leaving the site.
- **Experience pillars**: premium visual polish (3D hero, neon gradients), proof of authority via feature highlights and blog content, and instant pathways to contact or self-serve signup.

## 2. Goals & Success Metrics
| Goal | Metric | Target |
| --- | --- | --- |
| Convert visitors to leads | CTA clicks on `#contact` button | ≥15% of homepage visitors |
| Demonstrate expertise | Published blog posts per month | ≥4 posts | 
| Keep marketing fresh | Time to publish via admin dashboard | <10 minutes including preview |
| Secure access | Failed login rate due to auth issues | <2% |

## 3. Target Users & Use Cases
- **Prospective clients**: founders or marketing leads evaluating AI agencies; need fast clarity on services, pricing, and proof of execution.
- **Agency marketers/PMs**: own the blog and landing copy; need a zero-friction CMS with live Markdown preview.
- **Agency leadership**: care about consistent branding, transparent pricing tiers, and ability to toggle public signups for admins.

## 4. Key Features
### 4.1 Marketing Website (app/page.tsx, components `Navbar`, `Hero`, `Features`, `Pricing`, `Footer`)
- 3D hero (`components/3d/Scene`) with trust badges for Next.js, TypeScript, Supabase.
- Feature grid communicating speed, AI-first approach, cost transparency, clean code, scalability.
- Tiered pricing cards (MVP Starter, Growth, Enterprise) with CTA buttons that map to lead capture.
- Persistent CTA section (`#contact`) inviting consultation booking.

### 4.2 Blog Publishing (app/blog, `db/posts`)
- Public list page queries Drizzle + SQLite for `published` posts, sorts by `publishedAt`, and shows title/excerpt/date.
- Dynamic slug route renders Markdown (`react-markdown`, `remark-gfm`) with localized date formatting.
- Empty states for when content is still staged.

### 4.3 Authentication (`auth.ts`, app/login, app/signup)
- Powered by Better Auth + Drizzle adapter + SQLite tables (`users`, `sessions`, `accounts`, `verifications`).
- Email/password login form with redirect support and inline error handling.
- Optional signup page gated by `SIGNUP_ENABLED`; falls back to 404 when disabled to preserve security.

### 4.4 Admin Dashboard (app/(dashboard)/admin)
- Server page fetches all posts ordered by `updatedAt` and passes them to `PostManager` client component.
- `PostManager` capabilities:
  - Sidebar list of drafts/published posts with badges.
  - Form with title, slug (auto slugify), status toggle, Markdown editor (`@uiw/react-md-editor`) + live preview.
  - Actions: create draft, publish, toggle draft/published, delete, and inline feedback during mutations.
  - Uses server actions (`savePostAction`, `setPostStatusAction`, `deletePostAction`) for persistence and router refresh.

## 5. Content & Data Model
- **Post schema**: `id`, `slug` (unique), `title`, `excerpt`, `content`, `status`, `publishedAt`, timestamps, with indexes on slug and status for fast lookups.
- **Auth tables** follow Better Auth defaults with cascade relationships.
- All content lives in `db/sqlite.db` via Better SQLite + Drizzle.

## 6. Technical Constraints & Dependencies
- Next.js App Router (React Server Components) + TypeScript.
- Tailwind-style utility classes defined in `app/globals.css` for neon/dark theme.
- UI dependencies: `lucide-react` icons, `@uiw/react-md-editor`, `react-markdown`, `remark-gfm`.
- Environment flags: `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, `SIGNUP_ENABLED` (guards signup page).

## 7. Non-Goals
- No in-dashboard analytics, CRM integration, or multi-tenant client portals in the current scope.
- No WYSIWYG rich text beyond Markdown.
- No automated scheduling/publishing queue; posts are immediately published on action.

## 8. Rollout & Future Enhancements
1. **MVP (current)**: landing hero + pricing, blog listing + detail, Better Auth login, admin CRUD with Markdown preview.
2. **Next**: integrate actual scheduling for `publishedAt`, connect CTA button to form or Calendly, add draft preview links.
3. **Later**: multi-author roles, content tagging, analytics dashboard, integration with Supabase/Postgres for horizontal scaling.

## 9. Risks & Open Questions
- Reliance on local SQLite limits horizontal scaling; migration strategy to hosted DB needed if traffic grows.
- Need decision on how CTA button captures verified leads (form, calendar booking, or chat).
- Clarify password policy & email verification requirements for production use.
