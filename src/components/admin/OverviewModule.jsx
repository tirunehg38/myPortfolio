import { useQuery } from "@tanstack/react-query";
import {
  Clock,
  Cpu,
  Eye,
  FolderKanban,
  Mail,
  RefreshCw,
  Star,
} from "lucide-react";
import { adminApi } from "../../lib/api";

function StatCard({ label, value, sublabel, icon, accentClass }) {
  const IconComponent = icon;
  return (
    <div className="rounded-2xl border border-white/10 bg-[#201f29]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.3)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8999]">
            {label}
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#f5f5f8]">
            {value}
          </p>
          {sublabel && (
            <p className="mt-1 text-xs text-[#b4b3c0]">{sublabel}</p>
          )}
        </div>
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accentClass}`}
        >
          <IconComponent className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}

export default function OverviewModule({ onNavigateTab }) {
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: () => adminApi.getOverview(),
    staleTime: 30 * 1000,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-32 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-[#e06c5a]/35 bg-[#2a1b1d]/80 p-6">
        <p className="text-sm font-semibold text-[#ea8a7b]">
          Failed to load overview metrics: {error?.message}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#201f29] px-4 py-2 text-xs font-semibold text-[#f5f5f8] hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const counts = data?.counts || {};
  const recentUpdates = data?.recentUpdates || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
            Portfolio Summary
          </h2>
          <p className="mt-0.5 text-sm text-[#a8a7b5]">
            Live database metrics across your portfolio modules.
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#201f29] px-3.5 py-2 text-xs font-semibold text-[#d4d3e0] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a] disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`}
          />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Projects"
          value={counts.totalProjects ?? 0}
          sublabel={`${counts.featuredProjects ?? 0} featured`}
          icon={FolderKanban}
          accentClass="border-[#f8d49a]/30 bg-[#f8d49a]/12 text-[#f8d49a]"
        />
        <StatCard
          label="Published Projects"
          value={counts.publishedProjects ?? 0}
          sublabel="Visible in 3D Carousel"
          icon={Eye}
          accentClass="border-emerald-400/30 bg-emerald-400/12 text-emerald-300"
        />
        <StatCard
          label="Skills Count"
          value={counts.skillsCount ?? 0}
          sublabel={`${counts.totalSkillsCount ?? 0} total entries`}
          icon={Cpu}
          accentClass="border-sky-400/30 bg-sky-400/12 text-sky-300"
        />
        <StatCard
          label="Contact Messages"
          value={counts.contactMessages ?? 0}
          sublabel={`${counts.unreadMessages ?? 0} unread`}
          icon={Mail}
          accentClass="border-[#d88278]/35 bg-[#d88278]/15 text-[#d9a49c]"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#201f29]/95 p-5 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#f8d49a]" />
              <h3 className="text-sm font-bold text-[#f5f5f8]">
                Recent Updates
              </h3>
            </div>
            <span className="text-xs text-[#8a8999]">
              Latest {recentUpdates.length} changes
            </span>
          </div>

          {recentUpdates.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#8a8999]">
              No recent database activity recorded yet.
            </p>
          ) : (
            <ul className="divide-y divide-white/8">
              {recentUpdates.map((item) => (
                <li
                  key={`${item.type}-${item.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <span className="mr-2 inline-block rounded-md border border-white/10 bg-[#17161e] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f8d49a]">
                      {item.type}
                    </span>
                    <span className="font-medium text-[#f5f5f8]">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#8a8999]">
                    <span className="rounded-full border border-white/10 bg-[#1b1a23] px-2.5 py-0.5 text-[11px] text-[#b4b3c0]">
                      {item.status}
                    </span>
                    <span>
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#201f29]/95 p-5">
          <h3 className="border-b border-white/10 pb-3.5 text-sm font-bold text-[#f5f5f8]">
            Quick Actions
          </h3>
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab("projects")}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#f8d49a]/30 bg-[#f8d49a]/12 px-4 py-3 text-left text-xs font-bold text-[#f8d49a] transition-colors hover:bg-[#f8d49a]/20"
            >
              <span>Manage Projects &amp; Images</span>
              <FolderKanban className="h-4 w-4" />
            </button>
            <div className="rounded-xl border border-white/8 bg-[#17161e]/80 p-3.5 text-xs leading-relaxed text-[#a8a7b5]">
              <p className="flex items-center gap-1.5 font-semibold text-[#f5f5f8]">
                <Star className="h-3.5 w-3.5 text-[#f8d49a]" />
                <span>CMS Modules Ready</span>
              </p>
              <p className="mt-1">
                Projects &amp; Supabase image uploads are active. Skills,
                Journey, Profile, Resume, Messages, and Site Settings roll out
                in Phases 6–7.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
