import React from "react";
import { usePage } from "@inertiajs/react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { AuthUser, setAuthUser } from "@/lib/api";

interface SharedProps {
  auth?: {
    user: AuthUser | null;
  };
  [key: string]: unknown;
}

interface AppLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: string[];
}

export default function AppLayout({ children, breadcrumbs }: AppLayoutProps) {
  const { auth } = usePage<SharedProps>().props;
  const user = auth?.user ?? null;

  // Sinkronkan cache auth agar helper getAuthUser() di halaman selalu akurat
  setAuthUser(user);

  const layoutRole: "admin" | "guru" = user?.role === "guru" ? "guru" : "admin";
  const resolvedBreadcrumbs =
    breadcrumbs || ["SIMINV", layoutRole === "admin" ? "Inventaris Sekolah" : "Portal Guru"];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role={layoutRole} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar role={layoutRole} breadcrumbs={resolvedBreadcrumbs} />
        <main className="flex-1 p-6 md:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
