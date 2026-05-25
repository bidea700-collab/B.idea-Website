# B.Idea Website Technical Stack Documentation

## 1. Document Purpose

This document defines the recommended technical stack for the **B.Idea website**.

The website will be a premium, SEO-focused, lead-generation and portfolio showcase platform for B.Idea, a company focused on LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, 3D signage, and visual branding solutions.

The technical stack has been selected based on the following project requirements:

- Premium public website
- SEO-friendly pages
- Portfolio and blog system
- Inquiry form and booking form
- Hidden admin panel at `/b-admin`
- Supabase as Backend as a Service
- CMS-style admin management
- File uploads for portfolio, blogs, resumes, and inquiry references
- Fast performance on mobile and desktop
- Scalable future development

---

## 2. Recommended Final Stack Summary

| Layer | Recommended Technology |
|---|---|
| Frontend Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | Custom Components + shadcn/ui |
| Animation | Framer Motion |
| Backend as a Service | Supabase |
| Database | Supabase Postgres |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Admin Panel | Next.js protected routes under `/b-admin` |
| Form Handling | React Hook Form |
| Validation | Zod |
| SEO | Next.js Metadata API |
| Deployment | Vercel |
| Analytics | Google Analytics 4 |
| Search Indexing | Google Search Console |
| Optional Ad Tracking | Meta Pixel |
| Error Monitoring | Sentry, optional |
| Version Control | GitHub |

---

## 3. [ ] Phase 1: Frontend Framework

### 3.1 Recommended Choice: Next.js

The recommended frontend framework for the B.Idea website is **Next.js**.

### 3.2 Why Next.js Is Best for B.Idea

Next.js is the best fit because B.Idea needs more than a basic brochure website. The website will include public marketing pages, SEO-focused service pages, blog pages, portfolio pages, and a hidden admin dashboard.

Next.js is suitable for:

- SEO-heavy websites
- Service-based company websites
- Blog and content pages
- Dynamic portfolio pages
- Admin dashboard routes
- Fast page loading
- Server-side and static rendering
- Scalable future development

### 3.3 Why Not Only React + Vite

React + Vite is very fast and good for frontend apps, but B.Idea needs strong SEO for service pages and blogs. Since the website should rank on Google for terms like LED screen, glow sign board, ACP board signage, acrylic signage, and SS golden letter signage, Next.js is a better long-term choice.

### 3.4 Next.js Routing Structure

The project should use the Next.js App Router.

Recommended public routes:

```text
/
 /about
 /services
 /services/[slug]
 /portfolio
 /portfolio/[slug]
 /pricing
 /blog
 /blog/[slug]
 /careers
 /careers/[slug]
 /contact
```

Recommended admin routes:

```text
/b-admin
/b-admin/login
/b-admin/dashboard
/b-admin/inquiries
/b-admin/bookings
/b-admin/portfolio
/b-admin/services
/b-admin/blogs
/b-admin/testimonials
/b-admin/careers
/b-admin/settings
```

---

## 4. [ ] Phase 2: Programming Language

### 4.1 Recommended Choice: TypeScript

The recommended language is **TypeScript**.

### 4.2 Why TypeScript

TypeScript should be used because the website will include multiple forms, database tables, admin modules, portfolio management, blog management, booking management, and user role checks.

TypeScript will help prevent mistakes in:

- Supabase table data
- Form submissions
- Admin role checks
- Portfolio data
- Blog data
- Inquiry statuses
- Booking statuses
- Career applications
- API response handling

### 4.3 Type Safety Requirements

The project should define proper types for:

- Inquiry
- Booking
- Portfolio project
- Portfolio media
- Service
- Blog post
- Testimonial
- Career
- Career application
- Admin profile
- Site settings

---

## 5. [ ] Phase 3: Styling System

### 5.1 Recommended Choice: Tailwind CSS

The recommended styling system is **Tailwind CSS**.

### 5.2 Why Tailwind CSS

Tailwind CSS is suitable for B.Idea because the design needs to be custom, premium, futuristic, responsive, and visually polished.

It allows fast development of:

- Glassmorphism cards
- Dark premium layouts
- LED glow effects
- Responsive grids
- CTA buttons
- Portfolio layouts
- Admin dashboard layouts
- Mobile-first sections

### 5.3 Design Direction

The styling should follow the `design_doc.md` file.

The design style should be:

- Premium
- Futuristic
- Minimal
- Bold
- Corporate
- Luxury
- Tech-focused
- Clean
- High contrast
- Visually strong

### 5.4 Color Direction

Final colors should follow the design documentation. Recommended base direction:

- Deep black
- Graphite grey
- Electric blue
- Cyan glow
- Premium gold
- White text
- Soft grey text

---

## 6. [ ] Phase 4: UI Component System

### 6.1 Recommended Choice: Custom Components + shadcn/ui

The website should use mostly custom components, supported by **shadcn/ui** where useful.

### 6.2 Why This Combination

B.Idea’s public website needs a unique premium look, so the main marketing sections should not look like generic templates.

Custom components should be used for:

- Hero section
- Service cards
- Portfolio cards
- CTA sections
- Process sections
- Testimonial cards
- Industry cards
- Glow effects
- Premium navigation
- Footer

shadcn/ui can be used for:

- Admin dashboard tables
- Dialog boxes
- Form inputs
- Dropdowns
- Tabs
- Buttons
- Toast notifications
- Date picker
- Modal windows

### 6.3 Component Folder Structure

Recommended structure:

```text
/components
  /public
    Header.tsx
    Footer.tsx
    HeroSection.tsx
    ServiceCard.tsx
    PortfolioCard.tsx
    CTASection.tsx
  /admin
    AdminSidebar.tsx
    AdminTopbar.tsx
    AdminTable.tsx
    AdminStatCard.tsx
  /forms
    InquiryForm.tsx
    BookingForm.tsx
    CareerApplicationForm.tsx
  /ui
    Button.tsx
    Input.tsx
    Card.tsx
    Dialog.tsx
```

---

## 7. [ ] Phase 5: Animation System

### 7.1 Recommended Choice: Framer Motion

The recommended animation library is **Framer Motion**.

### 7.2 Animation Use Cases

Framer Motion should be used for:

- Hero entrance animation
- Scroll reveal effects
- Portfolio hover effects
- Service card hover effects
- Admin panel transitions
- Mobile menu animation
- CTA glow motion
- Section reveal animations

### 7.3 Animation Rules

Animations should feel premium and smooth, not heavy or distracting.

Important rules:

- Keep animations subtle
- Avoid too many moving elements at once
- Reduce animation complexity on mobile
- Do not reduce readability
- Do not slow down loading speed
- Avoid excessive parallax on mobile

---

## 8. [ ] Phase 6: Backend as a Service

### 8.1 Recommended Choice: Supabase

The backend should be powered by **Supabase**.

### 8.2 Why Supabase Is Best for B.Idea

Supabase is the best choice because the project needs:

- Database
- Authentication
- Admin login
- File storage
- Inquiry management
- Portfolio CMS
- Blog CMS
- Career applications
- Booking requests
- Role-based access
- Row Level Security
- Fast development without building a custom backend

### 8.3 Supabase Modules Required

The project should use:

- Supabase Database
- Supabase Auth
- Supabase Storage
- Supabase Row Level Security
- Supabase JavaScript Client
- Supabase Edge Functions, optional for future use

---

## 9. [ ] Phase 7: Database

### 9.1 Recommended Choice: Supabase Postgres

The website database should use **Supabase Postgres**.

### 9.2 Required Tables

The database should include:

```text
profiles
inquiries
bookings
services
portfolio_projects
portfolio_media
testimonials
blog_posts
careers
career_applications
site_settings
```

### 9.3 Data Access Model

Public users should only be allowed to:

- Read published content
- Submit inquiry forms
- Submit booking forms
- Submit career applications

Admin users should be allowed to:

- Read all leads
- Manage portfolio
- Manage services
- Manage blogs
- Manage testimonials
- Manage careers
- Manage site settings
- View uploaded resumes and inquiry reference files

---

## 10. [ ] Phase 8: Authentication

### 10.1 Recommended Choice: Supabase Auth

Admin login should be handled using **Supabase Auth**.

### 10.2 Admin Authentication Flow

The admin login flow should work like this:

1. Admin visits `/b-admin`.
2. If not logged in, admin is redirected to `/b-admin/login`.
3. Admin logs in with email and password.
4. Supabase verifies the user.
5. System checks the user role from the `profiles` table.
6. If the role is `admin` or `editor`, access is granted.
7. If the role is not valid, access is blocked.

### 10.3 Admin Roles

Recommended roles:

```text
admin
editor
```

### 10.4 Role Permissions

Admin:

- Full dashboard access
- Manage inquiries
- Manage bookings
- Manage portfolio
- Manage services
- Manage blogs
- Manage testimonials
- Manage careers
- Manage settings

Editor:

- Manage portfolio
- Manage blogs
- Manage testimonials
- Cannot delete inquiries
- Cannot manage site settings
- Cannot manage admin users

---

## 11. [ ] Phase 9: Security

### 11.1 Row Level Security

Supabase Row Level Security must be enabled on all tables.

### 11.2 Security Rules

Security should follow the least-privilege model.

Public users should not be able to read private inquiries, bookings, resumes, admin notes, or internal lead statuses.

### 11.3 Hidden Admin Route Security

The `/b-admin` route should be hidden from the public website, but hiding the route is not enough for security.

The admin panel must also have:

- Supabase Auth login
- Role-based authorization
- Protected routes
- Row Level Security
- Private storage rules
- Admin-only data access

### 11.4 Environment Security

Sensitive keys must never be exposed in frontend code.

Allowed frontend key:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Private keys should only be used in server-side code or secure backend environments:

```text
SUPABASE_SERVICE_ROLE_KEY
```

The service role key must never be committed to GitHub and must never be exposed in client-side JavaScript.

---

## 12. [ ] Phase 10: File Storage

### 12.1 Recommended Choice: Supabase Storage

The website should use **Supabase Storage** for files.

### 12.2 Required Buckets

```text
portfolio-media
blog-images
testimonial-images
career-resumes
inquiry-references
site-assets
```

### 12.3 Public Buckets

Public buckets:

```text
portfolio-media
blog-images
testimonial-images
site-assets
```

These can be publicly readable because they are used on the public website.

### 12.4 Private Buckets

Private buckets:

```text
career-resumes
inquiry-references
```

These should only be accessible to admin users.

### 12.5 Upload Validation

Uploads should validate:

- File type
- File size
- File name
- User permission
- Storage bucket
- Public/private access type

---

## 13. [ ] Phase 11: Form Handling

### 13.1 Recommended Choice: React Hook Form + Zod

Forms should be built using **React Hook Form** and validated with **Zod**.

### 13.2 Required Forms

The website should include:

- Inquiry form
- Booking form
- Career application form
- Admin login form
- Portfolio add/edit form
- Service add/edit form
- Blog add/edit form
- Testimonial add/edit form
- Career add/edit form
- Site settings form

### 13.3 Form Requirements

Every form should include:

- Required field validation
- Phone number validation
- Email validation
- File validation where required
- Loading state
- Success message
- Error message
- Spam protection
- Supabase submission handling

---

## 14. [ ] Phase 12: Admin Panel

### 14.1 Recommended Approach

The admin panel should be built inside the same Next.js application under the `/b-admin` route.

### 14.2 Why Same App Admin Is Best

Building the admin panel inside the same app is the best approach for this project because:

- Faster development
- Easier deployment
- Same Supabase connection
- Same styling system
- Easier route protection
- Easier CMS integration
- Lower maintenance cost

### 14.3 Admin Modules

The admin panel should include:

```text
Dashboard
Inquiries
Bookings
Portfolio
Services
Blogs
Testimonials
Careers
Applications
Settings
```

### 14.4 Admin Layout

The admin layout should include:

- Sidebar
- Topbar
- Dashboard cards
- Tables
- Filters
- Search
- Pagination
- Forms
- Dialogs
- Toast notifications
- Loading skeletons
- Empty states

---

## 15. [ ] Phase 13: SEO Stack

### 15.1 Recommended Choice: Next.js Metadata API

SEO should be handled using the **Next.js Metadata API**.

### 15.2 SEO Requirements

The website should include:

- Page titles
- Meta descriptions
- Canonical URLs
- Open Graph tags
- Twitter/X cards
- Robots rules
- Sitemap
- Favicon
- Image alt text
- Structured data
- Local business schema
- Service schema
- Blog schema

### 15.3 SEO Pages

SEO must be implemented for:

- Home
- About
- Services
- Individual service pages
- Portfolio
- Portfolio detail pages
- Pricing
- Blog
- Blog detail pages
- Careers
- Contact

### 15.4 Keyword Focus

Target keywords should include:

- LED screen manufacturer
- LED screen for advertisement
- Glow sign board maker
- LED sign board
- Acrylic sign board
- ACP board signage
- SS golden letter signage
- 3D letter signage
- Sign board company
- Outdoor LED screen
- Indoor LED display
- Shop sign board
- Mall LED display
- Retail signage solution

---

## 16. [ ] Phase 14: Deployment

### 16.1 Recommended Choice: Vercel

The recommended deployment platform is **Vercel**.

### 16.2 Why Vercel

Vercel is the recommended deployment choice because it works very well with Next.js.

It supports:

- GitHub deployment
- Preview deployments
- Production deployments
- Environment variables
- Custom domains
- SSL
- Fast global delivery
- Easy rollback
- Serverless functions
- Optimized Next.js hosting

### 16.3 Deployment Flow

Recommended deployment flow:

1. Push project to GitHub.
2. Connect GitHub repository to Vercel.
3. Add environment variables.
4. Deploy preview.
5. Test preview deployment.
6. Connect domain.
7. Deploy production.
8. Test live website.
9. Submit sitemap to Google Search Console.

---

## 17. [ ] Phase 15: Environment Variables

### 17.1 Required Environment Variables

Recommended environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_META_PIXEL_ID=
```

### 17.2 Environment Rules

Rules:

- Public variables must start with `NEXT_PUBLIC_`.
- Private keys must never start with `NEXT_PUBLIC_`.
- The service role key must only be used on the server side.
- Environment variables should be added to local `.env.local`.
- Production variables should be added inside Vercel.
- Never commit `.env.local` to GitHub.

---

## 18. [ ] Phase 16: Analytics & Tracking

### 18.1 Recommended Tools

The recommended analytics tools are:

- Google Analytics 4
- Google Search Console
- Meta Pixel, optional

### 18.2 Events to Track

Track these events:

- Inquiry form submitted
- Booking form submitted
- Career application submitted
- WhatsApp button clicked
- Phone number clicked
- Portfolio project opened
- Service page viewed
- Blog opened
- Quote CTA clicked

### 18.3 Tracking Purpose

Analytics will help B.Idea understand which services get the most interest, which pages generate leads, and where users are dropping off.

---

## 19. [ ] Phase 17: Performance Stack

### 19.1 Image Optimization

The website should use Next.js Image optimization where possible.

Images should be compressed and served in proper sizes.

### 19.2 Video Optimization

Videos should be used carefully because signage websites may contain heavy portfolio media.

Recommended rules:

- Compress videos
- Use short loops
- Avoid autoplay-heavy pages
- Lazy-load videos
- Use thumbnails
- Avoid large mobile videos where possible

### 19.3 Performance Requirements

Target Lighthouse scores:

```text
Performance: 85+
SEO: 90+
Accessibility: 85+
Best Practices: 90+
```

### 19.4 Loading Strategy

Use:

- Lazy loading
- Skeleton loaders
- Optimized image sizes
- Route-level loading states
- Minimal unnecessary JavaScript
- Server-rendered content where useful

---

## 20. [ ] Phase 18: Recommended Folder Structure

### 20.1 Project Structure

Recommended structure:

```text
bidea-website/
  app/
    page.tsx
    layout.tsx
    about/
    services/
    portfolio/
    pricing/
    blog/
    careers/
    contact/
    b-admin/
  components/
    public/
    admin/
    forms/
    ui/
  lib/
    supabase/
    validations/
    utils/
    seo/
  types/
  data/
  styles/
  public/
    images/
    icons/
    videos/
  middleware.ts
  .env.local
  next.config.js
  tailwind.config.ts
  package.json
```

### 20.2 Important Folders

`app/` should contain routes.

`components/` should contain reusable UI components.

`lib/supabase/` should contain Supabase client and server helpers.

`lib/validations/` should contain Zod schemas.

`types/` should contain TypeScript types.

`public/` should contain static images, icons, and videos.

---

## 21. [ ] Phase 19: Development Tools

### 21.1 Code Editor

Recommended editor:

```text
Cursor IDE
```

### 21.2 Version Control

Recommended version control:

```text
Git + GitHub
```

### 21.3 Package Manager

Recommended package manager:

```text
pnpm
```

Alternative:

```text
npm
```

### 21.4 Code Quality Tools

Recommended tools:

- ESLint
- Prettier
- TypeScript strict mode
- GitHub pull requests
- Environment variable validation

---

## 22. [ ] Phase 20: Optional Future Enhancements

### 22.1 Email Notifications

Add email notifications when a new inquiry, booking, or career application is submitted.

Recommended tools:

- Resend
- Supabase Edge Functions
- Vercel server functions

### 22.2 WhatsApp Automation

Future WhatsApp automation can be added using:

- WhatsApp Business API
- Meta Cloud API
- Third-party WhatsApp CRM tools

### 22.3 Quote Calculator

A quote calculator can be added later for:

- LED screen size
- Sign board size
- Material type
- Lighting type
- Indoor/outdoor use
- Installation complexity

### 22.4 CRM Integration

Future CRM integration can include:

- Lead stages
- Follow-up reminders
- Sales notes
- Call logs
- Lead export
- Admin notifications

---

## 23. Final Recommendation

The best technical stack for the B.Idea website is:

```text
Next.js + TypeScript + Tailwind CSS + Supabase + Vercel
```

This stack is recommended because it gives B.Idea:

- Strong SEO
- Fast loading pages
- Premium UI flexibility
- Easy admin panel development
- Supabase-powered backend
- Secure admin login
- Database and storage support
- Easy deployment
- Long-term scalability
- Lower maintenance compared to a fully custom backend

For this specific project, **Next.js should be chosen over plain React + Vite** because B.Idea needs SEO-focused service pages, portfolio pages, blog pages, and long-term search visibility.

---

## 24. Implementation Priority

The development should follow this order:

1. Next.js project setup
2. Tailwind CSS setup
3. Design system setup
4. Supabase project setup
5. Database schema setup
6. Authentication setup
7. Public pages
8. Forms
9. Admin panel
10. Storage
11. SEO
12. Analytics
13. Deployment
14. Final testing

---

## 25. Final Stack Decision

| Category | Final Decision |
|---|---|
| Frontend | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | Custom Components + shadcn/ui |
| Animation | Framer Motion |
| Backend | Supabase |
| Database | Supabase Postgres |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Admin Route | `/b-admin` |
| Forms | React Hook Form |
| Validation | Zod |
| Deployment | Vercel |
| Analytics | Google Analytics 4 |
| SEO | Next.js Metadata API |
| Version Control | GitHub |
