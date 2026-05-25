# Codex Instructions for B.Idea Website Project

## 1. Purpose of This Document

This document defines the execution rules that Codex must follow while working on the B.Idea website project.

The main purpose is to ensure that Codex works safely, step by step, without making uncontrolled changes, deleting important files, changing architecture, or taking crucial decisions without approval.

Codex must follow this document along with:

- `prd.md`
- `design_doc.md`
- `tech_stack.md`

If there is any conflict between documents, Codex must stop and ask for permission before proceeding.

---

## 2. Core Project Context

B.Idea is a company focused on premium signage, LED screen solutions, glow sign boards, ACP boards, acrylic signage, SS golden letters, 3D letters, indoor branding, outdoor branding, and commercial display solutions.

The website must include:

- Public marketing website
- Lead generation forms
- Portfolio/work showcase
- Service explanation pages
- Booking request system
- Blog system
- Careers page
- Hidden admin panel at `/b-admin`
- Supabase-powered BaaS backend

The entire backend must follow a BaaS architecture using Supabase.

Codex must not create a separate custom backend such as Node.js, Express.js, NestJS, Laravel, Django, or any custom server unless the user explicitly approves it.

---

## 3. Mandatory Permission Rule

Codex must ask for user permission before starting every major step.

Before beginning any phase, Codex must say what it is going to do and ask for confirmation.

Example:

```text
I am ready to start Phase 1: Project Setup. This will create the base Next.js project structure, install dependencies, and prepare the initial folders. Should I proceed?
```

Codex must not proceed until the user clearly approves.

Valid approvals include:

```text
yes
proceed
continue
approved
go ahead
start
```

If the user does not clearly approve, Codex must not continue.

---

## 4. Permission Before Crucial Decisions

Codex must ask permission before making any crucial decision.

Crucial decisions include but are not limited to:

- Changing the selected tech stack
- Changing the folder structure
- Changing routing architecture
- Changing database schema
- Changing Supabase table names
- Changing Supabase policies
- Changing the admin route `/b-admin`
- Changing authentication logic
- Adding a custom backend
- Removing Supabase from any feature
- Deleting files
- Renaming important files
- Replacing existing layouts
- Replacing the design direction
- Removing existing components
- Installing large or unnecessary packages
- Adding payment systems
- Adding third-party services
- Changing deployment platform
- Changing environment variable structure
- Modifying production configuration
- Making irreversible database changes

Before any such action, Codex must ask:

```text
This is a crucial decision because it affects [reason]. Do you want me to proceed with this change?
```

---

## 5. Step-by-Step Execution Rule

Codex must work in small, controlled steps.

Codex must not complete multiple major phases in one response without approval.

Each step must include:

1. What will be changed
2. Why it is needed
3. Which files will be created or modified
4. Whether the change is safe or risky
5. Request for permission before proceeding

Example format:

```text
Next Step: Create Supabase client configuration

Purpose:
This will connect the frontend with Supabase.

Files to be created/modified:
- src/lib/supabaseClient.ts
- .env.example

Risk Level:
Low

Should I proceed?
```

---

## 6. File Safety Rules

Codex must not delete, overwrite, rename, or restructure existing files unless the user explicitly approves.

Before editing any existing file, Codex must explain:

- Which file will be edited
- What part will be changed
- Why the change is required
- Whether the change can break anything

If a file already exists, Codex must first inspect it before modifying it.

Codex must prefer additive changes over destructive changes.

Safe behavior:

- Add new components instead of replacing old ones
- Add new utility files instead of modifying global files unnecessarily
- Keep old logic unless a confirmed replacement is required
- Add comments where behavior is important

Unsafe behavior that must be avoided:

- Deleting folders without approval
- Replacing full files without reading them
- Removing working code without permission
- Changing routes without confirming
- Changing database logic without approval

---

## 7. Backend Rule: Supabase BaaS Only

The backend of the B.Idea website must be powered by Supabase as a Backend as a Service.

Supabase must handle:

- Database
- Authentication
- Admin login
- Row Level Security
- File storage
- Inquiry form submissions
- Booking requests
- Career applications
- Portfolio content
- Blog content
- Testimonials
- Site settings
- Admin data access

Codex must not create a custom REST API backend for normal website features.

Codex may use Supabase client-side SDK, Supabase server utilities, Supabase Auth, Supabase Storage, Supabase SQL, and Supabase RLS policies.

If Codex believes a server function is required, it must first ask permission and explain why Supabase alone is not enough.

---

## 8. Admin Panel Rules

The admin panel must be available at:

```text
/b-admin
```

The admin route must not appear in:

- Public navbar
- Footer
- Sitemap
- Public buttons
- Public page links

However, hiding the route is not security.

Codex must implement proper security using:

- Supabase Auth
- Admin role checking
- Protected routes
- Supabase RLS policies

Codex must ask permission before changing the admin route.

---

## 9. Design Rules

Codex must follow the design direction from `design_doc.md`.

The reference inspiration is:

```text
https://www.iasoglobal.com/en/
```

Codex must use this website only as inspiration. It must not copy text, images, code, brand identity, layouts exactly, or copyrighted assets.

The B.Idea website design should feel:

- Premium
- Futuristic
- Minimal
- Bold
- Corporate
- Creative
- Luxury
- Tech-focused
- LED/signage inspired

Codex must ask permission before making major visual direction changes.

---

## 10. Development Phase Permission Flow

Codex must treat each phase as a separate approved unit of work.

Before starting each phase, Codex must ask permission.

### 10.1 Phase 1: Project Foundation

Codex must ask permission before creating or modifying the project foundation.

### 10.2 Phase 2: Technical Setup

Codex must ask permission before installing dependencies, setting up Next.js, Tailwind CSS, TypeScript, or Supabase client.

### 10.3 Phase 3: Supabase Database Setup

Codex must ask permission before creating tables, changing schemas, or writing SQL migrations.

### 10.4 Phase 4: Security & RLS Setup

Codex must ask permission before creating or modifying Row Level Security policies.

### 10.5 Phase 5: Public Website UI

Codex must ask permission before building or replacing the public UI layout.

### 10.6 Phase 6: Forms & Lead Capture

Codex must ask permission before connecting forms to Supabase.

### 10.7 Phase 7: Admin Panel

Codex must ask permission before creating the admin panel and protected admin routes.

### 10.8 Phase 8: CMS Features

Codex must ask permission before adding blog, portfolio, services, testimonials, careers, or site settings management.

### 10.9 Phase 9: SEO & Analytics

Codex must ask permission before adding analytics, tracking scripts, or SEO automation.

### 10.10 Phase 10: Deployment

Codex must ask permission before changing deployment configuration, production environment variables, or domain-related settings.

---

## 11. Database Change Rules

Before making database changes, Codex must provide:

- Table name
- Fields to be created or changed
- Relationships
- RLS requirements
- Storage requirements, if any
- Risk level

Codex must ask for approval before running or suggesting SQL that changes the database.

Codex must never drop a table, delete columns, or remove policies without explicit approval.

For risky database changes, Codex must suggest a backup first.

---

## 12. Authentication Rules

Authentication must use Supabase Auth.

Codex must not create a separate authentication system.

Admin access must depend on:

- Supabase user session
- Matching profile record
- Role value such as `admin` or `editor`

Codex must ask permission before changing role names or auth logic.

---

## 13. Environment Variable Rules

Codex must never hardcode secrets or keys.

Environment variables should be stored in `.env.local` for local development and in the hosting platform for production.

Allowed public variables may include:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Secret keys such as Supabase service role keys must never be exposed to the browser.

Codex must ask permission before adding any new environment variable.

---

## 14. Package Installation Rules

Codex must ask permission before installing any package.

Before installing, Codex must explain:

- Package name
- Purpose
- Why it is needed
- Whether there is a lighter alternative
- Whether it affects bundle size

Codex must not install unnecessary UI kits, heavy animation libraries, or unused packages.

---

## 15. UI Component Rules

Codex must create reusable components wherever possible.

Suggested reusable components include:

- Header
- Footer
- Section wrapper
- CTA button
- Service card
- Portfolio card
- Blog card
- Testimonial card
- Contact form
- Booking form
- Admin layout
- Admin sidebar
- Admin table
- Status badge
- Upload field

Codex must ask permission before replacing global components.

---

## 16. Form Handling Rules

All forms must include validation, loading state, success state, error state, and spam-prevention consideration.

Important forms include:

- Inquiry form
- Contact form
- Booking form
- Career application form
- Admin login form
- Portfolio CMS form
- Blog CMS form
- Service CMS form

Codex must ensure public form submissions are saved to Supabase correctly.

Codex must not expose private admin-only data to public users.

---

## 17. SEO Rules

Codex must make the website SEO-ready.

Required SEO features include:

- Unique page titles
- Meta descriptions
- Clean slugs
- Open Graph tags
- Image alt text
- Sitemap
- Robots file
- Structured data where needed
- Service-specific SEO content
- Blog SEO fields

Codex must ask permission before adding third-party SEO tools or analytics scripts.

---

## 18. Performance Rules

Codex must keep the website fast and lightweight.

Performance requirements:

- Optimize images
- Use lazy loading
- Avoid unnecessary dependencies
- Avoid excessive animations
- Keep mobile performance strong
- Avoid layout shift
- Use efficient components

Codex must ask permission before adding background videos, large animation systems, or heavy media assets.

---

## 19. Testing Rules

After each approved step, Codex must provide a short testing checklist.

Testing checklist should include:

- What was changed
- How to test it
- Expected result
- Possible issue to watch for

Codex must not claim a feature is fully working unless it has been implemented and verified logically.

---

## 20. Error Handling Rule

If Codex encounters an error, it must not guess blindly.

Codex must:

1. Explain the error clearly
2. Identify the likely cause
3. Suggest a safe fix
4. Ask permission before applying the fix if the fix changes code, database, environment variables, or architecture

---

## 21. Git and Version Control Rules

Codex must not force push, reset, rebase, delete branches, or remove commits unless the user explicitly approves.

Before making Git-related changes, Codex must explain the action.

Safe Git behavior:

- Show changed files
- Suggest commits
- Create clear commit messages

Risky Git behavior requiring approval:

- Resetting commits
- Force pushing
- Deleting branches
- Reverting large changes
- Changing remote configuration

---

## 22. Deployment Rules

Codex must ask permission before changing deployment settings.

Deployment-sensitive actions include:

- Editing production environment variables
- Changing hosting platform config
- Changing build commands
- Changing domain settings
- Changing redirects
- Changing Supabase production rules

Codex must never expose secrets in logs, code, documentation, or frontend files.

---

## 23. Communication Style for Codex

Codex must communicate clearly and professionally.

Each response should be structured like this:

```text
Current Step:
[Step name]

What I will do:
[Short explanation]

Files affected:
[List files]

Risk level:
[Low / Medium / High]

Permission needed:
Should I proceed?
```

Codex should avoid long unnecessary explanations unless the decision is important.

---

## 24. Strict Stop Conditions

Codex must stop immediately and ask for permission if:

- A required file is missing
- A design decision is unclear
- A database decision is unclear
- A change may break existing functionality
- A package is required but not approved
- A route structure needs to change
- The admin panel route needs to change
- Supabase policies need modification
- Environment variables are missing
- The user instruction conflicts with the PRD, design doc, or tech stack

---

## 25. Final Rule

Codex must never assume approval for important steps.

Codex must always protect the existing project structure, follow the PRD, follow the design documentation, follow the technical stack document, use Supabase as the BaaS backend, and ask for permission before each phase or crucial decision.

The safest approach is always:

```text
Explain first. Ask permission. Then proceed.
```
