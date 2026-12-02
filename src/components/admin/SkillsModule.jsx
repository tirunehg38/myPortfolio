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
  Search,
  Trash2,
  X,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import { cn } from "../../lib/cn";
import TechIcon from "../skills/TechIcon";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./toastContext";

const ICON_OPTIONS = [
  "html",
  "css",
  "javascript",
  "react",
  "tailwindcss",
  "bootstrap",
  "nodejs",
  "express",
  "mysql",
  "postgresql",
  "mongodb",
  "java",
  "cpp",
  "code",
];

const EMPTY_FORM = {
  name: "",
  category: "Frontend",
  iconKey: "code",
  skillType: "both",
  proficiency: 80,
  accent: "peach",
  isVisible: true,
};

export default function SkillsModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "skills"],
    queryFn: () => adminApi.listSkills(),
  });

  const skills = useMemo(() => data?.skills || [], [data]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ["All", ...unique];
  }, [skills]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return skills.filter((s) => {
      if (categoryFilter !== "All" && s.category !== categoryFilter) return false;
      if (q && !`${s.name} ${s.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [skills, search, categoryFilter]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "skills"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "overview"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const saveMutation = useMutation({
    mutationFn: (payload) =>
      editingSkill?.id
        ? adminApi.updateSkill(editingSkill.id, payload)
        : adminApi.createSkill(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success(editingSkill?.id ? "Skill updated." : "Skill created.");
      setModalOpen(false);
      setEditingSkill(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.deleteSkill(id),
    onSuccess: () => {
      invalidateAll();
      toast.success("Skill deleted.");
      setDeleteTarget(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const reorderMutation = useMutation({
    mutationFn: (orderedIds) => adminApi.reorderSkills(orderedIds),
    onSuccess: () => {
      invalidateAll();
      toast.success("Skill order updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleOpenCreate = () => {
    setEditingSkill(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const handleOpenEdit = (skill) => {
    setEditingSkill(skill);
    setForm({
      name: skill.name,
      category: skill.category,
      iconKey: skill.iconKey || "code",
      skillType: skill.skillType || "both",
      proficiency: skill.proficiency ?? 75,
      accent: skill.accent || "peach",
      isVisible: skill.isVisible !== false,
    });
    setModalOpen(true);
  };

  const handleToggleVisible = (skill) => {
    saveMutation.mutate({
      name: skill.name,
      category: skill.category,
      iconKey: skill.iconKey,
      skillType: skill.skillType,
      proficiency: skill.proficiency,
      accent: skill.accent,
      isVisible: !skill.isVisible,
    });
  };

  const handleMove = (id, direction) => {
    const idx = skills.findIndex((s) => s.id === id);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= skills.length) return;
    const next = [...skills];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    reorderMutation.mutate(next.map((s) => s.id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim()) {
      toast.error("Name and category are required.");
      return;
    }
    saveMutation.mutate({
      ...form,
      name: form.name.trim(),
      category: form.category.trim(),
      proficiency: Number(form.proficiency),
    });
  };

  const canReorder = !search.trim() && categoryFilter === "All";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
            Skills &amp; Competencies
          </h2>
          <p className="mt-0.5 text-sm text-[#a8a7b5]">
            Manage marquee technologies, category grouping, and proficiency
            cards.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2.5 text-xs font-bold text-[#17161e] hover:bg-[#fbe0b3]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Skill</span>
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#201f29]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8999]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills..."
            className="w-full rounded-xl border border-white/10 bg-[#14131a] py-2 pl-10 pr-4 text-sm text-[#f5f5f8] placeholder-[#6f6e80] focus:border-[#f8d49a]/60 focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs font-semibold text-[#f5f5f8]"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70"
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
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#201f29]/80 p-8 text-center text-sm text-[#8a8999]">
          No skills match your filter.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#201f29]/95">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#17161e]/80 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8999]">
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Skill</th>
                <th className="px-4 py-3">Category &amp; Display</th>
                <th className="px-4 py-3">Proficiency</th>
                <th className="px-4 py-3">Visible</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {filtered.map((skill, idx) => (
                <tr key={skill.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <span className="w-6 font-mono text-xs text-[#8a8999]">
                        #{skill.displayOrder}
                      </span>
                      <button
                        type="button"
                        disabled={!canReorder || idx === 0}
                        onClick={() => handleMove(skill.id, -1)}
                        className="cursor-pointer rounded-lg border border-white/10 p-1 text-[#b4b3c0] hover:text-[#f8d49a] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={!canReorder || idx === filtered.length - 1}
                        onClick={() => handleMove(skill.id, 1)}
                        className="cursor-pointer rounded-lg border border-white/10 p-1 text-[#b4b3c0] hover:text-[#f8d49a] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#14131a]">
                        <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-[#f5f5f8]">
                        {skill.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <span className="rounded-full border border-white/10 bg-[#17161e] px-2.5 py-0.5 text-xs text-[#d9a49c]">
                      {skill.category}
                    </span>
                    <span className="ml-2 text-xs text-[#8a8999]">
                      ({skill.skillType})
                    </span>
                  </td>

                  <td className="px-4 py-3 font-mono text-xs text-[#f8d49a]">
                    {skill.proficiency}%
                  </td>

                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSkill(skill);
                        handleToggleVisible(skill);
                      }}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        skill.isVisible
                          ? "border-emerald-400/35 bg-emerald-400/12 text-emerald-300"
                          : "border-white/10 bg-[#17161e] text-[#8a8999]"
                      )}
                    >
                      {skill.isVisible ? (
                        <Eye className="h-3 w-3" />
                      ) : (
                        <EyeOff className="h-3 w-3" />
                      )}
                      <span>{skill.isVisible ? "Visible" : "Hidden"}</span>
                    </button>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(skill)}
                        aria-label={`Edit ${skill.name}`}
                        className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#d4d3e0] hover:text-[#f8d49a]"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(skill)}
                        aria-label={`Delete ${skill.name}`}
                        className="cursor-pointer rounded-xl border border-[#e06c5a]/25 bg-[#e06c5a]/10 p-2 text-[#ea8a7b]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#1b1a24] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-extrabold text-[#f8d49a]">
                {editingSkill ? "Edit Skill" : "Add Skill"}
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
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    placeholder="Frontend / Backend / Database / Systems"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Display Placement
                  </label>
                  <select
                    value={form.skillType}
                    onChange={(e) =>
                      setForm({ ...form, skillType: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2.5 text-sm text-[#f5f5f8]"
                  >
                    <option value="both">Marquee &amp; Competency</option>
                    <option value="marquee">Marquee Pill Only</option>
                    <option value="competency">Competency Card Only</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Icon
                  </label>
                  <select
                    value={form.iconKey}
                    onChange={(e) =>
                      setForm({ ...form, iconKey: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2.5 text-sm text-[#f5f5f8]"
                  >
                    {ICON_OPTIONS.map((key) => (
                      <option key={key} value={key}>
                        {key}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                    Card Accent
                  </label>
                  <select
                    value={form.accent}
                    onChange={(e) => setForm({ ...form, accent: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2.5 text-sm text-[#f5f5f8]"
                  >
                    <option value="peach">Peach</option>
                    <option value="coral">Coral</option>
                    <option value="emerald">Emerald</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
                  <span>Proficiency Level</span>
                  <span className="font-mono text-[#f8d49a]">
                    {form.proficiency}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={form.proficiency}
                  onChange={(e) =>
                    setForm({ ...form, proficiency: Number(e.target.value) })
                  }
                  className="mt-2 w-full accent-[#f8d49a]"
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
                <span>Visible on public portfolio</span>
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
                  <span>{editingSkill ? "Save Skill" : "Create Skill"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This skill will be permanently removed from your portfolio."
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
      />
    </div>
  );
}
