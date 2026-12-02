import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import { cn } from "../../lib/cn";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./toastContext";

const TONES = ["slate", "coral", "indigo", "emerald", "amber", "rose"];
const ICONS = ["code", "layout", "layers", "server", "brain", "pulse"];

function toFormState(item) {
  if (!item) {
    return {
      milestoneLabel: "",
      status: "COMPLETED",
      dateLabel: "",
      iconKey: "code",
      tone: "slate",
      eyebrow: "",
      title: "",
      paragraphsText: "",
      projectsText: "",
      technologiesText: "",
      isVisible: true,
    };
  }
  return {
    milestoneLabel: item.milestoneLabel || item.milestone || "",
    status: item.status || "COMPLETED",
    dateLabel: item.dateLabel || "",
    iconKey: item.iconKey || "code",
    tone: item.tone || "slate",
    eyebrow: item.eyebrow || "",
    title: item.title || "",
    paragraphsText: (item.paragraphs || []).join("\n\n"),
    projectsText: (item.projects || []).join("\n"),
    technologiesText: (item.technologies || []).join(", "),
    isVisible: item.isVisible !== false,
  };
}

export default function JourneyModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(() => toFormState(null));
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "journey"],
    queryFn: () => adminApi.listJourney(),
  });

  const milestones = useMemo(() => data?.milestones || [], [data]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "journey"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "overview"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const saveMutation = useMutation({
    mutationFn: (payload) =>
      editingItem?.id
        ? adminApi.updateJourney(editingItem.id, payload)
        : adminApi.createJourney(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success(
        editingItem?.id ? "Milestone updated." : "Milestone created."
      );
      setModalOpen(false);
      setEditingItem(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.deleteJourney(id),
    onSuccess: () => {
      invalidateAll();
      toast.success("Milestone deleted.");
      setDeleteTarget(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const reorderMutation = useMutation({
    mutationFn: (orderedIds) => adminApi.reorderJourney(orderedIds),
    onSuccess: () => {
      invalidateAll();
      toast.success("Milestone order updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleMove = (id, direction) => {
    const idx = milestones.findIndex((m) => m.id === id);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= milestones.length) return;
    const next = [...milestones];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    reorderMutation.mutate(next.map((m) => m.id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Milestone title is required.");
      return;
    }

    const payload = {
      milestoneLabel: form.milestoneLabel.trim(),
      status: form.status.trim() || "COMPLETED",
      dateLabel: form.dateLabel.trim(),
      iconKey: form.iconKey,
      tone: form.tone,
      eyebrow: form.eyebrow.trim(),
      title: form.title.trim(),
      paragraphs: form.paragraphsText
        .split(/\n{2,}|\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      projects: form.projectsText
        .split("\n")
        .map((p) => p.trim())
        .filter(Boolean),
      technologies: form.technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      isVisible: form.isVisible,
    };

    saveMutation.mutate(payload);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
            Engineering Journey
          </h2>
          <p className="mt-0.5 text-sm text-[#a8a7b5]">
            Manage timeline milestones, descriptions, dates, and technologies.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setForm(toFormState(null));
            setModalOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2.5 text-xs font-bold text-[#17161e] hover:bg-[#fbe0b3]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Milestone</span>
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-[#e06c5a]/35 bg-[#2a1b1d]/80 p-6">
          <p className="text-sm text-[#ea8a7b]">{error?.message}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 cursor-pointer rounded-xl border border-white/15 bg-[#201f29] px-4 py-2 text-xs font-semibold"
          >
            Retry
          </button>
        </div>
      ) : milestones.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#201f29]/80 p-8 text-center text-sm text-[#8a8999]">
          No journey milestones yet.
        </div>
      ) : (
        <div className="space-y-3">
          {milestones.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#201f29]/95 p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-[#f8d49a]">
                    {item.milestoneLabel || `#${idx + 1}`}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#17161e] px-2.5 py-0.5 text-[11px] text-[#d9a49c]">
                    {item.status}
                  </span>
                  {item.dateLabel && (
                    <span className="text-[#8a8999]">{item.dateLabel}</span>
                  )}
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px]",
                      item.isVisible
                        ? "border-emerald-400/30 text-emerald-300"
                        : "border-white/10 text-[#8a8999]"
                    )}
                  >
                    {item.isVisible ? (
                      <Eye className="h-3 w-3" />
                    ) : (
                      <EyeOff className="h-3 w-3" />
                    )}
                    {item.isVisible ? "Visible" : "Hidden"}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f5f5f8]">
                  {item.title}
                </h3>
                <p className="line-clamp-2 text-xs text-[#a8a7b5]">
                  {item.paragraphs?.[0] || item.eyebrow}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0 || reorderMutation.isPending}
                  onClick={() => handleMove(item.id, -1)}
                  className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#b4b3c0] hover:text-[#f8d49a] disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={
                    idx === milestones.length - 1 || reorderMutation.isPending
                  }
                  onClick={() => handleMove(item.id, 1)}
                  className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#b4b3c0] hover:text-[#f8d49a] disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(item);
                    setForm(toFormState(item));
                    setModalOpen(true);
                  }}
                  aria-label={`Edit ${item.title}`}
                  className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#d4d3e0] hover:text-[#f8d49a]"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label={`Delete ${item.title}`}
                  className="cursor-pointer rounded-xl border border-[#e06c5a]/25 bg-[#e06c5a]/10 p-2 text-[#ea8a7b]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1b1a24] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-extrabold text-[#f8d49a]">
                {editingItem ? "Edit Milestone" : "New Milestone"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[#8a8999] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Milestone Label
                  </label>
                  <input
                    type="text"
                    value={form.milestoneLabel}
                    onChange={(e) =>
                      setForm({ ...form, milestoneLabel: e.target.value })
                    }
                    placeholder="Milestone 01"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Status
                  </label>
                  <input
                    type="text"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    placeholder="COMPLETED / CURRENT FOCUS"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Date / Period
                  </label>
                  <input
                    type="text"
                    value={form.dateLabel}
                    onChange={(e) =>
                      setForm({ ...form, dateLabel: e.target.value })
                    }
                    placeholder="2025 - Present"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Eyebrow
                  </label>
                  <input
                    type="text"
                    value={form.eyebrow}
                    onChange={(e) =>
                      setForm({ ...form, eyebrow: e.target.value })
                    }
                    placeholder="Backend Development"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Icon
                  </label>
                  <select
                    value={form.iconKey}
                    onChange={(e) =>
                      setForm({ ...form, iconKey: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  >
                    {ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Tone
                  </label>
                  <select
                    value={form.tone}
                    onChange={(e) => setForm({ ...form, tone: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
                  >
                    {TONES.map((tone) => (
                      <option key={tone} value={tone}>
                        {tone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  Description Paragraphs (one per line)
                </label>
                <textarea
                  rows={4}
                  value={form.paragraphsText}
                  onChange={(e) =>
                    setForm({ ...form, paragraphsText: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  Projects Built (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.projectsText}
                  onChange={(e) =>
                    setForm({ ...form, projectsText: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={form.technologiesText}
                  onChange={(e) =>
                    setForm({ ...form, technologiesText: e.target.value })
                  }
                  placeholder="React, Node.js, PostgreSQL"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-[#f5f5f8]">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) =>
                    setForm({ ...form, isVisible: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#f8d49a]"
                />
                <span>Visible on public timeline</span>
              </label>

              <div className="flex justify-end gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="cursor-pointer rounded-xl border border-white/10 bg-[#252431] px-4 py-2 text-xs font-semibold text-[#d4d3e0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2 text-xs font-bold text-[#17161e] disabled:opacity-50"
                >
                  {saveMutation.isPending && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  )}
                  <span>
                    {editingItem ? "Save Milestone" : "Create Milestone"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title}"?`}
        description="This milestone will be permanently removed from your timeline."
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
      />
    </div>
  );
}
