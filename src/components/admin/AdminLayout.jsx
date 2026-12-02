import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase, ExternalLink, LogOut, Menu, X } from "lucide-react";
import { cn } from "../../lib/cn";
import { useAdminLogout, useAdminSession } from "../../hooks/useAdminAuth";
import { ADMIN_TABS } from "./adminTabs";
import { useToast } from "./toastContext";

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: admin } = useAdminSession();
  const logoutMutation = useAdminLogout();
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      toast.info("Signed out of admin session.");
      navigate("/admin/login", { replace: true });
    } catch {
      navigate("/admin/login", { replace: true });
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#f8d49a]/35 bg-[#f8d49a]/12 text-[#f8d49a]">
              <Briefcase className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-tight text-[#f5f5f8]">
                Portfolio <span className="text-[#f8d49a]">CMS</span>
              </p>
              <p className="text-[11px] text-[#8a8999]">Admin Console</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-[#8a8999] hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Admin sections" className="mt-6 space-y-1">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onTabChange(tab.id);
                  setSidebarOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all",
                  isActive
                    ? "border border-[#f8d49a]/30 bg-[#f8d49a]/12 text-[#f8d49a] shadow-sm"
                    : "border border-transparent text-[#b4b3c0] hover:bg-white/5 hover:text-white"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </span>
                {!tab.ready && (
                  <span className="rounded-full border border-white/10 bg-[#17161e] px-2 py-0.5 text-[10px] font-semibold text-[#8a8999]">
                    Soon
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        {admin && (
          <div className="rounded-xl border border-white/10 bg-[#17161e]/80 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-[#f5f5f8]">
              {admin.name}
            </p>
            <p className="truncate text-[11px] text-[#8a8999]">{admin.email}</p>
          </div>
        )}

        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#252430]/70 px-3 py-2 text-xs font-semibold text-[#d4d3e0] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Live Portfolio</span>
        </Link>

        <button
          type="button"
          disabled={logoutMutation.isPending}
          onClick={handleLogout}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e06c5a]/30 bg-[#e06c5a]/10 px-3 py-2 text-xs font-semibold text-[#ea8a7b] transition-colors hover:bg-[#e06c5a]/20 disabled:opacity-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{logoutMutation.isPending ? "Signing out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#17161e] text-[#f5f5f8]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#1b1a23] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 border-r border-white/10 bg-[#1b1a23]">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#17161e]/90 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#201f29] text-[#f5f5f8] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-base font-bold tracking-tight text-[#f5f5f8] sm:text-lg">
              {ADMIN_TABS.find((t) => t.id === activeTab)?.label || "Dashboard"}
            </h1>
          </div>

          <span className="hidden rounded-full border border-[#f8d49a]/25 bg-[#f8d49a]/10 px-3 py-1 text-[11px] font-semibold text-[#f8d49a] sm:inline-flex">
            Authenticated Admin
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
