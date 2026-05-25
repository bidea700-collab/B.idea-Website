B.Idea Website PRD — Phase-Wise Execution Document
1. [ ] Phase 1: Project Foundation & Planning
1.1 Goal

Set up the base direction of the B.Idea website, finalize the company positioning, confirm the website goals, collect all required assets, and prepare the project for development.

1.2 Company Overview

B.Idea is a company focused on premium signage, LED display, and branding fabrication work. The company mainly provides LED screens, glow sign boards, ACP boards, acrylic signage, stainless-steel golden letters, and other custom branding display solutions.

The company serves businesses that need strong physical brand visibility through indoor and outdoor signage, illuminated boards, mall displays, storefront branding, office branding, product display screens, and advertisement-based LED solutions.

1.3 Core Business Services

B.Idea’s main services include:

LED screen solutions, glow sign boards, ACP boards, acrylic signage, SS golden letters, 3D letters, indoor branding, outdoor branding, shop sign boards, mall display screens, retail branding solutions, office signage, and custom fabricated signage.

1.4 Website Goals

The website should support lead generation, portfolio showcase, service explanation, booking calls, brand credibility, SEO visibility, and admin-based content management.

1.5 Target Audience

The website is mainly for customers and businesses that require LED screens, glow sign boards, ACP boards, acrylic signage, SS letters, and other visual branding solutions.

The target audience includes retail shops, malls, showrooms, restaurants, cafes, corporate offices, real estate companies, educational institutions, clinics, event companies, advertising agencies, and brands that need physical advertising displays.

1.6 Required Assets

The project will require the final company logo, brand colors, business contact details, office address, WhatsApp number, email address, social media links, portfolio images, portfolio videos, testimonials, and the final design document.

1.7 Design Reference

The final website design should follow the design document once it is provided. Until then, the visual direction should remain futuristic, premium, minimal, bold, creative, corporate, luxury, and tech-focused.

2. [ ] Phase 2: Technical Setup
2.1 Goal

Set up the frontend project, backend connection, routing system, environment variables, and basic project structure.

2.2 Recommended Technology Stack

The website should be built using a modern frontend framework such as React with Vite or Next.js.

Supabase will be used as the Backend as a Service. It will handle database, authentication, file storage, admin access, form submissions, and content management.

2.3 Frontend Requirements

The frontend should include a clean folder structure, reusable components, global layout, responsive styling, Tailwind CSS, animation support, form handling, and Supabase client integration.

2.4 Routing Structure

The public website routes should include:

/
/about
/services
/services/:slug
/portfolio
/portfolio/:slug
/pricing
/blog
/blog/:slug
/careers
/careers/:slug
/contact

The hidden admin routes should include:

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

2.5 Supabase Setup

The Supabase project should be created and connected with the frontend using the Supabase Project URL and Anon Key.

Environment variables should be added properly, and the frontend should be tested to confirm that Supabase connection is working.

3. [ ] Phase 3: Database & Backend Structure
3.1 Goal

Create the complete Supabase database structure required for the public website and admin panel.

3.2 Database Tables

The required Supabase tables should include:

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

3.3 Profiles Table

The profiles table will store admin and editor user information. It should include user ID, full name, email, role, active status, created date, and updated date.

3.4 Inquiries Table

The inquiries table will store all contact and quote form submissions from public users.

It should include full name, phone, WhatsApp number, email, company name, service required, project location, approximate size, budget range, message, uploaded reference file, lead status, admin note, created date, and updated date.

3.5 Bookings Table

The bookings table will store consultation and site visit requests.

It should include full name, phone, email, service required, preferred date, preferred time, location, message, booking status, admin note, created date, and updated date.

3.6 Services Table

The services table will store service page content such as LED screen, glow sign board, ACP board, acrylic signage, SS golden letters, and other services.

It should include title, slug, short description, full description, category, featured image, active status, SEO title, SEO description, created date, and updated date.

3.7 Portfolio Tables

The portfolio_projects table will store project details.

The portfolio_media table will store multiple images or videos connected to each project.

Portfolio data should include project title, category, client name, location, description, materials used, service type, cover image, featured status, published status, completion date, and media gallery.

3.8 Blog Table

The blog_posts table will store SEO blog content.

It should include title, slug, excerpt, content, cover image, author, status, SEO title, SEO description, keywords, published date, created date, and updated date.

3.9 Careers Tables

The careers table will store job openings.

The career_applications table will store job applications submitted by users.

Applications should support resume upload through Supabase Storage.

3.10 Site Settings Table

The site_settings table will store business name, phone number, WhatsApp number, email, address, Google Map link, social media links, footer text, business hours, and other global website settings.

4. [ ] Phase 4: Supabase Security & Storage
4.1 Goal

Secure all website data using Supabase Row Level Security and create the required storage buckets.

4.2 Storage Buckets

The required storage buckets should include:

portfolio-media
blog-images
testimonial-images
career-resumes
inquiry-references
site-assets

4.3 Public Access Rules

Public users should be able to read only published services, published portfolio projects, published testimonials, published blog posts, and active job openings.

4.4 Public Submission Rules

Public users should be able to submit inquiries, booking requests, and career applications.

4.5 Admin Access Rules

Only authenticated admin users should be able to view and manage inquiries, bookings, portfolio projects, services, blogs, testimonials, careers, site settings, and applications.

4.6 File Security

Portfolio images and blog images can be public.

Career resumes and inquiry reference files should be private and accessible only to admin users.

4.7 Admin Route Security

The admin route /b-admin should be hidden from the public website navigation, but it must still be protected with login, admin role checking, and Supabase Row Level Security.

5. [ ] Phase 5: Public Website UI Development
5.1 Goal

Build the complete public-facing website with a premium, futuristic, and conversion-focused design.

5.2 Global UI

The website should include a responsive header, footer, logo, navigation menu, mobile menu, WhatsApp floating button, global CTA buttons, loading states, error states, and smooth animations.

5.3 Visual Style

The design should feel futuristic, premium, bold, minimal, creative, corporate, luxury, and technology-focused.

The suggested visual direction includes dark backgrounds, LED glow effects, glassmorphism cards, metallic accents, premium typography, smooth hover effects, and high-quality signage images.

5.4 Mobile Responsiveness

The website must work properly on desktop, laptop, tablet, Android mobile, and iPhone.

The mobile version should have easy navigation, visible CTA buttons, a sticky WhatsApp button, and fast-loading sections.

6. [ ] Phase 6: Home Page Development
6.1 Goal

Create a strong landing page that clearly explains what B.Idea does and converts visitors into leads.

6.2 Hero Section

The hero section should include a powerful headline, short subheadline, premium LED/signage visual, and strong CTA buttons.

Suggested headline:

Premium LED Screens & Signage Solutions That Make Your Brand Impossible to Ignore

Suggested CTA buttons:

Get Free Quote, View Our Work, and WhatsApp Us.

6.3 Services Preview

The Home page should highlight LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, 3D letters, indoor branding, and outdoor branding.

6.4 Industries Served

The Home page should show industries such as retail stores, malls, restaurants, corporate offices, real estate, educational institutions, clinics, and event companies.

6.5 Portfolio Preview

The Home page should display selected completed projects to build trust and encourage visitors to explore the full portfolio.

6.6 Why Choose B.Idea

This section should explain B.Idea’s strengths, such as custom design, premium materials, LED expertise, strong finishing, end-to-end installation, and business-focused branding.

6.7 Process Section

The process should include consultation, site measurement, design concept, material selection, fabrication, installation, and final handover.

6.8 Final CTA

The Home page should end with a strong lead-generation call-to-action encouraging users to request a quote or contact B.Idea on WhatsApp.

7. [ ] Phase 7: About Page Development
7.1 Goal

Build trust and explain B.Idea’s company background, expertise, quality, and purpose.

7.2 Company Introduction

The About page should introduce B.Idea as a signage and branding solution company that helps businesses become visible through LED screens, glow sign boards, ACP boards, acrylic signage, SS letters, and custom display solutions.

7.3 Mission

B.Idea’s mission should focus on helping businesses stand out with high-quality, durable, and visually impactful signage solutions.

7.4 Vision

The vision should position B.Idea as a trusted signage and LED branding partner for businesses, malls, stores, and commercial spaces.

7.5 Quality Commitment

The page should highlight material quality, finishing standards, installation accuracy, and long-term durability.

7.6 Industries Served

The About page should include the different business types B.Idea serves, such as retail, corporate, hospitality, real estate, education, healthcare, and events.

8. [ ] Phase 8: Services Page Development
8.1 Goal

Explain all B.Idea services clearly and help users choose the right signage or display solution.

8.2 Main Services Page

The main Services page should show all service categories with short descriptions, images, and CTA buttons.

8.3 LED Screen Service Page

This page should explain indoor LED screens, outdoor LED screens, mall display screens, retail promotional screens, event LED screens, advertisement LED panels, and product showcase screens.

8.4 Glow Sign Board Service Page

This page should explain LED glow sign boards, acrylic glow boards, backlit boards, front-lit boards, 3D glow letters, and shop sign boards.

8.5 ACP Board Service Page

This page should explain ACP board signage for shop fronts, office exteriors, commercial branding, elevation panels, and logo boards.

8.6 Acrylic Signage Service Page

This page should explain acrylic letters, acrylic LED boards, acrylic logo signs, indoor acrylic branding, and premium acrylic name boards.

8.7 SS Golden Letter Service Page

This page should explain stainless-steel letters, golden SS letters, rose-gold letters, silver letters, mirror-finish letters, and premium office or showroom branding.

8.8 3D Letter Signage Service Page

This page should explain 3D acrylic letters, channel letters, front-lit letters, back-lit letters, halo-lit letters, and metal-side letters.

8.9 Indoor Branding Service Page

This page should explain reception logos, office wall branding, directional signage, indoor display boards, and product display branding.

8.10 Outdoor Branding Service Page

This page should explain storefront boards, hoardings, outdoor LED panels, building signage, road-facing branding, and commercial display boards.

8.11 Service Page CTA

Every service page should include an inquiry CTA, WhatsApp button, related portfolio projects, and FAQ section.

9. [ ] Phase 9: Portfolio / Work Page Development
9.1 Goal

Showcase completed B.Idea projects and build credibility through real work.

9.2 Portfolio Listing

The portfolio page should include a project grid, category filters, featured projects, hover effects, image lazy loading, and CTA sections.

9.3 Portfolio Categories

Portfolio categories should include LED Screen, Glow Sign Board, ACP Board, Acrylic Signage, SS Golden Letters, 3D Letter Signage, Indoor Branding, Outdoor Branding, Retail, Mall, Corporate, Restaurant, and Real Estate.

9.4 Portfolio Detail Page

Each portfolio project should have a dedicated detail page with project title, category, location, client name, project description, materials used, image gallery, video gallery, related services, related projects, and inquiry CTA.

9.5 Project Data

Each portfolio item should store title, slug, category, client name, location, short description, full description, materials used, service type, cover image, gallery images, featured status, published status, and completion date.

10. [ ] Phase 10: Pricing Page Development
10.1 Goal

Explain B.Idea’s pricing approach without forcing fixed prices for custom signage work.

10.2 Pricing Strategy

The pricing page should use a quote-based pricing model because signage cost depends on size, material, lighting type, fabrication complexity, installation location, electrical requirements, and site condition.

10.3 Pricing Sections

The pricing page should include Starter Signage, Premium Branding, and LED Display Solutions as service categories.

10.4 Starter Signage

This section should target small shops, offices, and indoor sign boards.

It may include acrylic boards, basic glow sign boards, small branding boards, and simple installation.

10.5 Premium Branding

This section should target showrooms, stores, restaurants, clinics, and offices.

It may include ACP boards, acrylic LED letters, SS golden letters, 3D signage, and indoor or outdoor installation.

10.6 LED Display Solutions

This section should target malls, large stores, events, outdoor promotion, and commercial advertising.

It may include indoor LED screens, outdoor LED screens, display setup, installation, technical consultation, and maintenance discussion.

10.7 Pricing Disclaimer

The page should clearly mention that final pricing depends on size, material, lighting type, installation complexity, site condition, and customization requirements.

11. [ ] Phase 11: Contact Page & Lead Forms
11.1 Goal

Capture high-quality leads from interested customers.

11.2 Contact Page

The Contact page should include a contact form, phone number, WhatsApp button, email address, office address, Google Map, business hours, and booking CTA.

11.3 Inquiry Form Fields

The inquiry form should collect full name, phone number, WhatsApp number, email, company name, service required, project location, approximate size, budget range, message, and reference image upload.

11.4 Form Validation

The form should validate required fields, prevent empty submissions, show clear error messages, and show a success message after submission.

11.5 Supabase Submission

After the inquiry form is submitted, the data should be saved in the Supabase inquiries table and visible inside the admin panel.

11.6 File Upload

If the user uploads a reference image, the file should be stored in the Supabase inquiry-references bucket and linked to the inquiry record.

12. [ ] Phase 12: Booking Calendar
12.1 Goal

Allow customers to request consultation calls, site visits, or project discussions.

12.2 Booking Form

The booking form should collect customer name, phone number, email, preferred date, preferred time, service required, location, and message.

12.3 Booking Submission

Booking data should be saved in the Supabase bookings table.

12.4 Booking Status

Booking statuses should include pending, confirmed, cancelled, and completed.

12.5 Admin Booking Management

Admin users should be able to view bookings, confirm bookings, cancel bookings, add notes, and mark bookings as completed.

13. [ ] Phase 13: Blog System
13.1 Goal

Build SEO authority and educate potential customers about signage, LED screens, and branding solutions.

13.2 Blog Listing Page

The Blog page should show blog cards, featured blogs, categories, search option, and pagination if required.

13.3 Blog Detail Page

Each blog should have a detail page with title, cover image, author, publish date, content body, related blogs, and CTA.

13.4 Suggested Blog Topics

Suggested blog topics include what is a glow sign board, acrylic vs ACP signage, best signage ideas for retail stores, why LED screens are useful for mall advertising, how to choose the right sign board for your shop, SS golden letters vs acrylic letters, indoor vs outdoor LED screen guide, and signage maintenance tips.

13.5 Blog SEO

Each blog should include SEO title, meta description, keywords, slug, image alt text, and internal links to service pages.

14. [ ] Phase 14: Careers Page
14.1 Goal

Allow B.Idea to post job openings and receive applications through the website.

14.2 Careers Listing Page

The Careers page should display active job openings with job title, location, department, job type, and apply button.

14.3 Career Detail Page

Each career page should include job title, department, location, job type, experience required, salary range if available, job description, requirements, and apply form.

14.4 Application Form

The application form should collect full name, phone number, email, experience, resume upload, portfolio link, and message.

14.5 Supabase Submission

Career applications should be saved in the Supabase career_applications table, and resumes should be uploaded to the career-resumes storage bucket.

15. [ ] Phase 15: Admin Panel Foundation
15.1 Goal

Build the hidden and secure admin system at /b-admin.

15.2 Admin Access

The admin panel should be accessible only through /b-admin.

It should not appear in the public website header, footer, sitemap, or visible navigation.

15.3 Admin Login

The admin login should use Supabase Auth with email and password.

15.4 Admin Role Check

Only users with admin or editor roles should be able to access the admin dashboard.

Unauthorized users should be redirected or blocked.

15.5 Admin Layout

The admin panel should include a sidebar, topbar, dashboard layout, responsive admin structure, loading states, empty states, and error states.

16. [ ] Phase 16: Admin Dashboard
16.1 Goal

Give B.Idea a clear overview of leads, bookings, content, and website activity.

16.2 Dashboard Cards

The dashboard should show total inquiries, new inquiries, contacted leads, converted leads, booking requests, career applications, portfolio project count, and blog post count.

16.3 Recent Activity

The dashboard should show recent inquiries, recent bookings, recent career applications, lead status summary, and quick action buttons.

17. [ ] Phase 17: Admin Inquiry Management
17.1 Goal

Allow admin users to manage all customer inquiries from the website.

17.2 Inquiry List

The inquiry list should include search, filter by service, filter by status, date filter, sorting, and pagination.

17.3 Inquiry Detail

Admin should be able to view full inquiry details, view uploaded reference files, update lead status, add admin notes, mark leads as contacted, quoted, converted, lost, or follow-up required.

17.4 Lead Statuses

Lead statuses should include new, contacted, quoted, converted, lost, and follow-up required.

18. [ ] Phase 18: Admin Portfolio Management
18.1 Goal

Allow admin users to add, edit, delete, publish, and manage portfolio projects.

18.2 Portfolio CMS

Admin should be able to add project title, category, client name, location, description, materials used, cover image, multiple project images, video if required, featured status, and publish status.

18.3 Portfolio Media

Admin should be able to upload multiple images and videos for each portfolio project.

18.4 Project Visibility

Admin should be able to publish, unpublish, feature, or remove portfolio projects.

19. [ ] Phase 19: Admin Services Management
19.1 Goal

Allow admin users to manage all service content on the website.

19.2 Services CMS

Admin should be able to add, edit, delete, activate, or deactivate services.

19.3 Service Content Fields

Each service should include title, slug, short description, full description, category, service image, FAQs, SEO title, and SEO description.

20. [ ] Phase 20: Admin Blog Management
20.1 Goal

Allow admin users to create and manage SEO blogs.

20.2 Blog CMS

Admin should be able to add, edit, delete, save as draft, publish, and unpublish blog posts.

20.3 Blog Content Fields

Each blog should include title, slug, excerpt, cover image, content, author, SEO title, SEO description, keywords, status, and published date.

21. [ ] Phase 21: Admin Testimonials Management
21.1 Goal

Allow admin users to manage customer testimonials.

21.2 Testimonials CMS

Admin should be able to add, edit, delete, publish, and unpublish testimonials.

21.3 Testimonial Fields

Each testimonial should include client name, client business, project type, rating, testimonial text, image if available, and published status.

22. [ ] Phase 22: Admin Careers Management
22.1 Goal

Allow admin users to manage job openings and applications.

22.2 Job Management

Admin should be able to add, edit, delete, activate, and deactivate job openings.

22.3 Job Fields

Each job should include job title, department, location, job type, experience required, salary range, job description, and requirements.

22.4 Application Management

Admin should be able to view applications, view resumes, download resumes, update application status, add notes, and mark candidates as shortlisted, interview scheduled, rejected, or hired.

23. [ ] Phase 23: Admin Site Settings
23.1 Goal

Allow admin users to update general website information from the admin panel.

23.2 Editable Settings

Admin should be able to update business name, logo, phone number, WhatsApp number, email, address, Google Map link, Facebook link, Instagram link, LinkedIn link, YouTube link, footer text, and business hours.

24. [ ] Phase 24: SEO Setup
24.1 Goal

Make the website search-engine friendly and ready for organic traffic.

24.2 Technical SEO

The website should include page titles, meta descriptions, Open Graph tags, Twitter/X card tags, canonical URLs, sitemap.xml, robots.txt, favicon, image alt text, structured schema markup, local business schema, service schema, and blog schema.

24.3 Target Keywords

The website should target keywords such as LED screen manufacturer, LED screen for advertisement, glow sign board maker, LED sign board, acrylic sign board, ACP board signage, SS golden letter signage, 3D letter signage, sign board company, outdoor LED screen, indoor LED display, shop sign board, mall LED display, and retail signage solution.

24.4 Page-Level SEO

Each main page, service page, blog page, and portfolio page should have a unique SEO title, meta description, slug, image alt text, heading structure, and CTA.

25. [ ] Phase 25: Analytics & Tracking
25.1 Goal

Track leads, visitor behavior, CTA clicks, and website performance.

25.2 Required Tracking

The website should include Google Analytics 4 and Google Search Console.

Meta Pixel can be added if B.Idea plans to run Meta ads.

25.3 Event Tracking

The website should track inquiry form submissions, WhatsApp button clicks, phone number clicks, booking form submissions, career application submissions, portfolio views, and service page views.

26. [ ] Phase 26: Performance Optimization
26.1 Goal

Make the website fast, smooth, responsive, and optimized for all devices.

26.2 Image Optimization

Images should be compressed, converted to WebP where possible, lazy-loaded, and properly sized for desktop and mobile.

26.3 Video Optimization

Videos should be compressed, lazy-loaded, and used carefully to avoid slowing down the website.

26.4 Animation Optimization

Animations should be smooth but lightweight. Heavy animations should not affect mobile performance.

26.5 Lighthouse Targets

The target Lighthouse scores should be Performance 85+, SEO 90+, Accessibility 85+, and Best Practices 90+.

27. [ ] Phase 27: QA & Testing
27.1 Goal

Test the complete website before launch.

27.2 Public Website Testing

All public pages should be tested, including Home, About, Services, service detail pages, Portfolio, portfolio detail pages, Pricing, Contact, Blog, Careers, and all CTA buttons.

27.3 Form Testing

Inquiry form, booking form, career application form, file upload, success messages, validation errors, and Supabase data saving should be tested properly.

27.4 Admin Testing

Admin login, admin logout, unauthorized access blocking, inquiry management, portfolio management, blog management, services management, careers management, settings management, and RLS security should be tested.

27.5 Device Testing

The website should be tested on desktop, laptop, tablet, Android mobile, iPhone if available, Chrome, Edge, and Safari if available.

28. [ ] Phase 28: Deployment
28.1 Goal

Launch the website publicly with the domain, SSL, Supabase backend, and all live features working.

28.2 Deployment Setup

The frontend should be deployed on the selected hosting platform, connected with GitHub, and configured with production environment variables.

28.3 Domain Setup

The custom domain should be connected, SSL should be active, and the live website should load correctly.

28.4 Production Testing

The live website, admin panel, forms, file uploads, Supabase data saving, SEO metadata, favicon, sitemap, and analytics should be tested after deployment.

28.5 Final Launch Requirements

Before launch, the domain should work, SSL should work, forms should save data, admin login should work, Supabase should work, SEO metadata should be visible, sitemap should be submitted, and Google Search Console should be connected.

29. [ ] Phase 29: Post-Launch Maintenance
29.1 Goal

Keep the website updated, secure, optimized, and useful after launch.

29.2 Content Maintenance

B.Idea should regularly add new portfolio projects, testimonials, blogs, service updates, and career openings.

29.3 Technical Maintenance

The website should be monitored for broken links, speed issues, Supabase usage, security policies, dependency updates, and form errors.

29.4 SEO Maintenance

Google Search Console should be reviewed regularly, blogs should be published consistently, service pages should be improved over time, and new keywords should be targeted based on search performance.

Final Phase Completion Tracker
Phase	Name	Status
1	Phase 1: Project Foundation & Planning	[ ]
2	Phase 2: Technical Setup	[ ]
3	Phase 3: Database & Backend Structure	[ ]
4	Phase 4: Supabase Security & Storage	[ ]
5	Phase 5: Public Website UI Development	[ ]
6	Phase 6: Home Page Development	[ ]
7	Phase 7: About Page Development	[ ]
8	Phase 8: Services Page Development	[ ]
9	Phase 9: Portfolio / Work Page Development	[ ]
10	Phase 10: Pricing Page Development	[ ]
11	Phase 11: Contact Page & Lead Forms	[ ]
12	Phase 12: Booking Calendar	[ ]
13	Phase 13: Blog System	[ ]
14	Phase 14: Careers Page	[ ]
15	Phase 15: Admin Panel Foundation	[ ]
16	Phase 16: Admin Dashboard	[ ]
17	Phase 17: Admin Inquiry Management	[ ]
18	Phase 18: Admin Portfolio Management	[ ]
19	Phase 19: Admin Services Management	[ ]
20	Phase 20: Admin Blog Management	[ ]
21	Phase 21: Admin Testimonials Management	[ ]
22	Phase 22: Admin Careers Management	[ ]
23	Phase 23: Admin Site Settings	[ ]
24	Phase 24: SEO Setup	[ ]
25	Phase 25: Analytics & Tracking	[ ]
26	Phase 26: Performance Optimization	[ ]
27	Phase 27: QA & Testing	[ ]
28	Phase 28: Deployment	[ ]
29	Phase 29: Post-Launch Maintenance	[ ]