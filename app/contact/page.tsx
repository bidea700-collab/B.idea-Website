import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/BookingForm";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { TrackedAnchor } from "@/components/public/TrackedAnchor";
import { getPublicSiteSettings } from "@/lib/supabase/publicData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact B.Idea for LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, and custom branding display project inquiries.",
};

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="Contact"
          title="Start a signage or LED display project with B.Idea."
          description="Share your project requirement, preferred signage type, location, and reference images so B.Idea can prepare the right next step."
        />
        <Section
          eyebrow="Lead Capture"
          title="Send an inquiry or request a project discussion."
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
              <h2 className="text-2xl font-semibold text-white">
                Project inquiries
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                Use the details below for direct communication, or submit the
                inquiry form with your project requirement.
              </p>
              <div className="mt-8 grid gap-3 text-sm">
                <ContactItem
                  label="Phone"
                  value={settings.phone}
                  href={settings.phone ? `tel:${settings.phone}` : undefined}
                  eventName="phone_link_clicked"
                />
                <ContactItem
                  label="WhatsApp"
                  value={settings.whatsappNumber}
                  href={
                    settings.whatsappNumber
                      ? `https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`
                      : undefined
                  }
                  eventName="whatsapp_button_clicked"
                />
                <ContactItem
                  label="Email"
                  value={settings.email}
                  href={settings.email ? `mailto:${settings.email}` : undefined}
                  eventName="email_link_clicked"
                />
                <ContactItem label="Address" value={settings.address} />
                <ContactItem label="Business hours" value={settings.businessHours} />
              </div>

              <MapPanel
                address={settings.address}
                googleMapLink={settings.googleMapLink}
              />
            </div>

            <InquiryForm />
          </div>
        </Section>
        <Section
          eyebrow="Booking"
          title="Request a call, site visit, or project discussion."
          className="bg-[#0B0B0B]"
        >
          <BookingForm />
        </Section>
      </main>
      <Footer />
    </>
  );
}

function ContactItem({
  label,
  value,
  href,
  eventName,
}: {
  label: string;
  value: string;
  href?: string;
  eventName?: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#050505] p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
        {label}
      </p>
      {href && value ? (
        <TrackedAnchor
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          eventName={eventName || "contact_link_clicked"}
          eventParams={{ label }}
          className="mt-2 inline-flex break-all text-[#DCDCDC] transition hover:text-white"
        >
          {value}
        </TrackedAnchor>
      ) : (
        <p className="mt-2 break-words text-[#DCDCDC]">
          {value || "To be updated"}
        </p>
      )}
    </div>
  );
}

function MapPanel({
  address,
  googleMapLink,
}: {
  address: string;
  googleMapLink: string;
}) {
  const embedUrl = getGoogleMapEmbedUrl(googleMapLink);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#050505]">
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title="B.Idea location map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full"
        />
      ) : (
        <div className="grid min-h-72 place-items-center px-6 py-10 text-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#FFC857]">
              Location
            </p>
            <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
              {address ||
                "The office address and map link can be updated from site settings."}
            </p>
          </div>
        </div>
      )}
      {googleMapLink ? (
        <TrackedAnchor
          href={googleMapLink}
          target="_blank"
          rel="noreferrer"
          eventName="map_link_clicked"
          className="block border-t border-white/10 px-5 py-4 text-sm font-semibold text-[#00D4FF] transition hover:text-white"
        >
          Open in Google Maps
        </TrackedAnchor>
      ) : null}
    </div>
  );
}

function getGoogleMapEmbedUrl(value: string) {
  if (!value) {
    return "";
  }

  if (value.includes("/embed?")) {
    return value;
  }

  return "";
}
