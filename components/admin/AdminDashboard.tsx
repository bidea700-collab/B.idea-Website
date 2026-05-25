"use client";

import { useEffect, useState } from "react";
import { countAdminRows, fetchAdminRows } from "@/lib/supabase/adminAuth";
import { StatusBadge } from "./StatusBadge";

type InquiryPreview = {
  id: string;
  full_name: string;
  phone: string;
  service_required: string;
  lead_status: string;
  created_at: string;
};

type BookingPreview = {
  id: string;
  full_name: string;
  service_required: string;
  booking_status: string;
  preferred_date: string;
  created_at: string;
};

type ApplicationPreview = {
  id: string;
  full_name: string;
  job_title: string;
  application_status: string;
  created_at: string;
};

type DashboardStats = {
  totalInquiries: number;
  newInquiries: number;
  pendingBookings: number;
  careerApplications: number;
  portfolioProjects: number;
  blogPosts: number;
  activeServices: number;
  activeJobs: number;
};

const emptyStats: DashboardStats = {
  totalInquiries: 0,
  newInquiries: 0,
  pendingBookings: 0,
  careerApplications: 0,
  portfolioProjects: 0,
  blogPosts: 0,
  activeServices: 0,
  activeJobs: 0,
};

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>(emptyStats);
  const [inquiries, setInquiries] = useState<InquiryPreview[]>([]);
  const [bookings, setBookings] = useState<BookingPreview[]>([]);
  const [applications, setApplications] = useState<ApplicationPreview[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadDashboard() {
      const [
        totalInquiries,
        newInquiries,
        pendingBookings,
        careerApplications,
        portfolioProjects,
        blogPosts,
        activeServices,
        activeJobs,
        inquiryRows,
        bookingRows,
        applicationRows,
      ] = await Promise.all([
        countAdminRows("inquiries"),
        countAdminRows("inquiries", "lead_status=eq.new"),
        countAdminRows("bookings", "booking_status=eq.pending"),
        countAdminRows("career_applications"),
        countAdminRows("portfolio_projects"),
        countAdminRows("blog_posts"),
        countAdminRows("services", "is_active=eq.true"),
        countAdminRows("careers", "is_active=eq.true"),
        fetchAdminRows<InquiryPreview>(
          "inquiries",
          "id,full_name,phone,service_required,lead_status,created_at",
        ),
        fetchAdminRows<BookingPreview>(
          "bookings",
          "id,full_name,service_required,booking_status,preferred_date,created_at",
        ),
        fetchAdminRows<ApplicationPreview>(
          "career_applications",
          "id,full_name,job_title,application_status,created_at",
        ),
      ]);

      if (!isActive) {
        return;
      }

      setStats({
        totalInquiries,
        newInquiries,
        pendingBookings,
        careerApplications,
        portfolioProjects,
        blogPosts,
        activeServices,
        activeJobs,
      });
      setInquiries(inquiryRows);
      setBookings(bookingRows);
      setApplications(applicationRows);
      setIsLoading(false);
    }

    loadDashboard();

    return () => {
      isActive = false;
    };
  }, []);

  const statCards = [
    { label: "Total Inquiries", value: stats.totalInquiries },
    { label: "New Inquiries", value: stats.newInquiries },
    { label: "Pending Bookings", value: stats.pendingBookings },
    { label: "Applications", value: stats.careerApplications },
    { label: "Portfolio Projects", value: stats.portfolioProjects },
    { label: "Blog Posts", value: stats.blogPosts },
    { label: "Active Services", value: stats.activeServices },
    { label: "Active Jobs", value: stats.activeJobs },
  ];

  return (
    <div className="grid gap-8">
      {isLoading ? (
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-sm text-[#A7A7A7]">
          Loading dashboard data...
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-white/10 bg-[#111111] p-6"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#00D4FF]">
              {card.label}
            </p>
            <p className="mt-4 text-2xl font-semibold text-white">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <PreviewTable
          title="Recent Inquiries"
          emptyText="No inquiries loaded yet."
          rows={inquiries.map((inquiry) => ({
            title: inquiry.full_name,
            subtitle: inquiry.service_required,
            status: inquiry.lead_status,
            meta: formatDate(inquiry.created_at),
          }))}
        />
        <PreviewTable
          title="Recent Bookings"
          emptyText="No bookings loaded yet."
          rows={bookings.map((booking) => ({
            title: booking.full_name,
            subtitle: booking.service_required,
            status: booking.booking_status,
            meta: formatDate(booking.preferred_date),
          }))}
        />
        <PreviewTable
          title="Recent Applications"
          emptyText="No applications loaded yet."
          rows={applications.map((application) => ({
            title: application.full_name,
            subtitle: application.job_title,
            status: application.application_status,
            meta: formatDate(application.created_at),
          }))}
        />
      </div>
    </div>
  );
}

function PreviewTable({
  title,
  rows,
  emptyText,
}: {
  title: string;
  rows: {
    title: string;
    subtitle: string;
    status: string;
    meta: string;
  }[];
  emptyText: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-5 grid gap-3">
        {rows.length ? (
          rows.map((row) => (
            <div
              key={`${row.title}-${row.subtitle}-${row.meta}`}
              className="grid gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#DCDCDC]"
            >
              <div>
                <p className="font-semibold text-white">{row.title}</p>
                <p className="mt-1 text-[#A7A7A7]">{row.subtitle}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#A7A7A7]">{row.meta}</span>
                <StatusBadge status={row.status} />
              </div>
            </div>
          ))
        ) : (
          <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#A7A7A7]">
            {emptyText}
          </p>
        )}
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
