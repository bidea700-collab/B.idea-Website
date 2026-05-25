-- B.Idea starter content seed.
-- Run this after schema.sql succeeds and the tables are visible in Supabase.

insert into public.site_settings (
  business_name,
  phone,
  whatsapp_number,
  email,
  address,
  footer_text,
  business_hours
)
select
  'B.Idea',
  null,
  null,
  null,
  null,
  'Premium LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, and commercial branding displays.',
  null
where not exists (select 1 from public.site_settings);

insert into public.services (
  title,
  slug,
  short_description,
  full_description,
  category,
  faqs,
  is_active,
  seo_title,
  seo_description
)
values
  (
    'LED Screen Solutions',
    'led-screen-solutions',
    'Indoor and outdoor LED screens for malls, showrooms, events, advertisements, and retail promotions.',
    'B.Idea plans LED screen solutions for commercial spaces that need high visibility, strong brightness, and a premium display presence.',
    'LED Display',
    '[{"question":"Can LED screens be used outdoors?","answer":"Yes. Outdoor LED screens require suitable brightness, weather-ready planning, and installation checks."},{"question":"Is sizing custom?","answer":"Yes. Screen size depends on viewing distance, site space, content type, and installation conditions."}]'::jsonb,
    true,
    'LED Screen Solutions',
    'LED screen solutions for indoor displays, outdoor advertisements, malls, showrooms, retail promotions, and commercial branding.'
  ),
  (
    'Glow Sign Boards',
    'glow-sign-boards',
    'LED glow boards, acrylic glow boards, backlit boards, front-lit boards, and shop sign boards.',
    'Glow sign boards help shops, restaurants, offices, and showrooms stay visible during the day and night with clean illuminated branding.',
    'Illuminated Signage',
    '[{"question":"Which glow board type is best?","answer":"The best type depends on storefront size, lighting preference, budget, and brand style."},{"question":"Can glow boards include 3D letters?","answer":"Yes. Glow signage can include 3D letters, acrylic faces, and LED lighting depending on the design."}]'::jsonb,
    true,
    'Glow Sign Boards',
    'Glow sign board solutions for shops, restaurants, offices, showrooms, acrylic glow boards, LED boards, and illuminated signage.'
  ),
  (
    'ACP Board Signage',
    'acp-board-signage',
    'ACP board signage for shop fronts, office exteriors, commercial branding, elevation panels, and logo boards.',
    'ACP board signage gives storefronts and commercial exteriors a clean, structured, and premium surface for brand visibility.',
    'Exterior Signage',
    '[{"question":"Why use ACP for signage?","answer":"ACP gives a neat panel finish and works well with logos, lettering, lighting, and storefront branding."},{"question":"Can ACP signage include lighting?","answer":"Yes. ACP panels can be paired with glow letters, LED elements, and other illuminated branding."}]'::jsonb,
    true,
    'ACP Board Signage',
    'ACP board signage for shop fronts, office exteriors, commercial branding, elevation panels, and premium logo boards.'
  ),
  (
    'Acrylic Signage',
    'acrylic-signage',
    'Acrylic letters, acrylic LED boards, acrylic logo signs, indoor branding, and premium name boards.',
    'Acrylic signage delivers a sharp, polished look for offices, showrooms, reception areas, shops, and indoor branding spaces.',
    'Acrylic Signage',
    '[{"question":"Is acrylic signage suitable indoors?","answer":"Yes. Acrylic signage is widely used for reception logos, indoor name boards, and premium wall branding."},{"question":"Can acrylic signs be illuminated?","answer":"Yes. Acrylic can be combined with LED lighting for glow effects and premium visibility."}]'::jsonb,
    true,
    'Acrylic Signage',
    'Acrylic signage for acrylic letters, acrylic LED boards, logo signs, indoor branding, and premium name boards.'
  ),
  (
    'SS Golden Letters',
    'ss-golden-letters',
    'Stainless-steel golden, rose-gold, silver, and mirror-finish letters for premium branding.',
    'SS golden letters create a luxury identity for offices, showrooms, clinics, restaurants, and high-end brand spaces.',
    'Metal Letters',
    '[{"question":"Where are SS golden letters used?","answer":"They are commonly used in offices, showrooms, reception areas, clinics, restaurants, and premium retail spaces."},{"question":"Can the finish be customized?","answer":"Yes. Finish options can include gold, rose-gold, silver, and mirror-like treatments depending on project needs."}]'::jsonb,
    true,
    'SS Golden Letters',
    'SS golden letter signage for premium office branding, showroom logos, stainless-steel letters, and mirror-finish signs.'
  )
on conflict (slug) do update set
  title = excluded.title,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  category = excluded.category,
  faqs = excluded.faqs,
  is_active = excluded.is_active,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  updated_at = now();

insert into public.portfolio_projects (
  title,
  slug,
  category,
  client_name,
  location,
  short_description,
  full_description,
  materials_used,
  service_type,
  is_featured,
  is_published
)
values
  (
    'Retail LED Display Concept',
    'retail-led-display-concept',
    'LED Screen',
    'Demo Retail Brand',
    'Retail Showroom',
    'A high-brightness LED display concept for promotional storefront visibility.',
    'This starter project shows how B.Idea can present LED display work with project context, materials, service links, and future media galleries.',
    'Indoor LED panel, Display controller, Mounting frame',
    'LED Screen Solutions',
    true,
    true
  ),
  (
    'Glow Sign Board Storefront',
    'glow-sign-board-storefront',
    'Glow Sign Board',
    'Demo Store',
    'Shop Front',
    'An illuminated storefront board concept for night visibility and strong brand recall.',
    'This starter project prepares the portfolio layout for glow sign board photos, fabrication notes, and lead-generation CTAs.',
    'Acrylic face, LED modules, Metal frame',
    'Glow Sign Boards',
    true,
    true
  )
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  client_name = excluded.client_name,
  location = excluded.location,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  materials_used = excluded.materials_used,
  service_type = excluded.service_type,
  is_featured = excluded.is_featured,
  is_published = excluded.is_published,
  updated_at = now();

insert into public.blog_posts (
  title,
  slug,
  excerpt,
  content,
  author,
  status,
  seo_title,
  seo_description,
  keywords,
  published_at
)
values
  (
    'What is a glow sign board?',
    'what-is-a-glow-sign-board',
    'A simple guide to glow sign boards, how they improve storefront visibility, and where businesses commonly use them.',
    'A glow sign board is an illuminated signage solution used by shops, restaurants, offices, clinics, and showrooms to stay visible during the day and at night.\n\nThe right glow board depends on storefront size, lighting preference, material choice, installation conditions, and the brand style the business wants to show.',
    'B.Idea Team',
    'published',
    'What is a Glow Sign Board?',
    'Learn what a glow sign board is, where it is used, and why illuminated signage helps shops, restaurants, offices, and showrooms stay visible.',
    array['Signage Guide', 'Glow Sign Boards'],
    now()
  )
on conflict (slug) do update set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  author = excluded.author,
  status = excluded.status,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  keywords = excluded.keywords,
  published_at = excluded.published_at,
  updated_at = now();

insert into public.careers (
  title,
  slug,
  department,
  location,
  job_type,
  experience_required,
  salary_range,
  job_description,
  requirements,
  is_active
)
values
  (
    'Signage Fabrication Technician',
    'signage-fabrication-technician',
    'Fabrication',
    'Workshop / Site',
    'Full-time',
    '1-3 years',
    'To be discussed',
    'Support fabrication, finishing, and installation preparation for signage, acrylic, ACP, and letter-based branding work.',
    'Basic understanding of signage materials and fabrication tools, Comfortable with workshop and site-based work, Attention to finishing quality and measurement accuracy',
    true
  )
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  job_type = excluded.job_type,
  experience_required = excluded.experience_required,
  salary_range = excluded.salary_range,
  job_description = excluded.job_description,
  requirements = excluded.requirements,
  is_active = excluded.is_active,
  updated_at = now();
