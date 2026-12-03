import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  FolderPlus,
  Image as ImageIcon,
  Search,
  Trash2,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import { cn } from "../../lib/cn";
import { safeExternalHref } from "../../lib/url";
import GitHubIcon from "../projects/GitHubIcon";
import ProjectModal from "../projects/ProjectModal";
import ConfirmDialog from "./ConfirmDialog";
import ProjectFormModal from "./ProjectFormModal";
import { useToast } from "./toastContext";

const FILTER_CATEGORIES = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Frontend",
  "Systems & C++",
];

export default function ProjectsModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingProject, setEditingProject] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "projects"],
    queryFn: () => adminApi.listProjects(),
  });

  const projects = useMemo(() => data?.projects || [], [data]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((proj) => {
      if (
        categoryFilter !== "All" &&
        proj.category !== categoryFilter &&
        !(proj.categories || []).includes(categoryFilter)
      ) {
        return false;
      }
      if (statusFilter === "published" && !proj.published) return false;
      if (statusFilter === "draft" && proj.published) return false;
      if (statusFilter === "featured" && !proj.featured) return false;

      if (q) {
        const hay = `${proj.title} ${proj.subtitle} ${proj.cardSummary} ${(proj.stack || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, search, categoryFilter, statusFilter]);

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "projects"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "overview"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const saveMutation = useMutation({
    mutationFn: (payload) =>
      editingProject?.id
        ? adminApi.updateProject(editingProject.id, payload)
        : adminApi.createProject(payload),
    onSuccess: (res) => {
      if (res?.project) {
        queryClient.setQueryData(["admin", "projects"], (prev) => {
          if (!prev?.projects) return prev;
          const exists = prev.projects.some((p) => p.id === res.project.id);
          return {
            ...prev,
            projects: exists
              ? prev.projects.map((p) => (p.id === res.project.id ? res.project : p))
              : [...prev.projects, res.project],
          };
        });
      }
      invalidateAll();
      toast.success(
        editingProject?.id
          ? "Project updated successfully."
          : "Project created. You can now upload screenshots."
      );
      if (!editingProject?.id && res?.project) {
        setEditingProject(res.project);
      } else {
        setFormOpen(false);
        setEditingProject(null);
      }
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.deleteProject(id),
    onSuccess: () => {
      invalidateAll();
      toast.success("Project deleted.");
      setDeleteTarget(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const togglePublishMutation = useMutation({
    mutationFn: ({ id, published }) =>
      adminApi.toggleProjectPublish(id, published),
    onSuccess: (res) => {
      invalidateAll();
      toast.success(
        res.project.published ? "Project published." : "Project unpublished."
      );
    },
    onError: (err) => toast.error(err.message),
  });

  const toggleFeatureMutation = useMutation({
    mutationFn: ({ id, featured }) =>
      adminApi.toggleProjectFeature(id, featured),
    onSuccess: (res) => {
      invalidateAll();
      toast.success(
        res.project.featured ? "Project featured." : "Removed from featured."
      );
    },
    onError: (err) => toast.error(err.message),
  });

  const reorderMutation = useMutation({
    mutationFn: (orderedIds) => adminApi.reorderProjects(orderedIds),
    onSuccess: () => {
      invalidateAll();
      toast.success("Project order updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const uploadImageMutation = useMutation({
    mutationFn: ({ projectId, formData }) =>
      adminApi.uploadProjectImage(projectId, formData),
    onSuccess: async (_, variables) => {
      invalidateAll();
      const updated = await adminApi.getProject(variables.projectId);
      setEditingProject(updated.project);
      toast.success("Screenshot uploaded.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteImageMutation = useMutation({
    mutationFn: ({ projectId, imageId }) =>
      adminApi.deleteProjectImage(projectId, imageId),
    onSuccess: async (_, variables) => {
      invalidateAll();
      const updated = await adminApi.getProject(variables.projectId);
      setEditingProject(updated.project);
      toast.success("Screenshot removed.");
    },
    onError: (err) => toast.error(err.message),
  });

  const setCoverMutation = useMutation({
    mutationFn: ({ projectId, imageId }) =>
      adminApi.updateProjectImage(projectId, imageId, { isCover: true }),
    onSuccess: async (_, variables) => {
      invalidateAll();
      const updated = await adminApi.getProject(variables.projectId);
      setEditingProject(updated.project);
      toast.success("Cover image updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleMoveOrder = (projectId, direction) => {
    const idx = projects.findIndex((p) => p.id === projectId);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= projects.length) return;

    const reordered = [...projects];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    reorderMutation.mutate(reordered.map((p) => p.id));
  };

  const canReorder =
    !search.trim() && categoryFilter === "All" && statusFilter === "all";

  return (
    <div className="space-y-6">
      {/* Header & Create Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
            Projects Management
          </h2>
          <p className="mt-0.5 text-sm text-[#a8a7b5]">
            Create, edit, reorder, feature, preview, and publish projects shown
            in your 3D carousel.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProject(null);
            setFormOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2.5 text-xs font-bold text-[#17161e] shadow-[0_8px_24px_rgba(248,212,154,0.22)] transition-colors hover:bg-[#fbe0b3]"
        >
          <FolderPlus className="h-4 w-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#201f29]/90 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8999]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, stack, or summary..."
            className="w-full rounded-xl border border-white/10 bg-[#14131a] py-2 pl-10 pr-4 text-sm text-[#f5f5f8] placeholder-[#6f6e80] focus:border-[#f8d49a]/60 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs font-semibold text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
          >
            {FILTER_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs font-semibold text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published Only</option>
            <option value="draft">Drafts Only</option>
            <option value="featured">Featured Only</option>
          </select>
        </div>
      </div>

      {/* Table / Loading / Empty / Error */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-20 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-[#e06c5a]/35 bg-[#2a1b1d]/80 p-6">
          <p className="text-sm font-semibold text-[#ea8a7b]">
            Error loading projects: {error?.message}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 cursor-pointer rounded-xl border border-white/15 bg-[#201f29] px-4 py-2 text-xs font-semibold text-[#f5f5f8]"
          >
            Retry
          </button>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#201f29]/80 p-10 text-center">
          <p className="text-base font-bold text-[#f5f5f8]">No projects found</p>
          <p className="mt-1 text-sm text-[#8a8999]">
            Adjust your filters or create a new project to populate the carousel.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#201f29]/95 shadow-[0_16px_44px_rgba(0,0,0,0.35)]">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#17161e]/80 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a8999]">
                <th className="px-4 py-3.5">Order</th>
                <th className="px-4 py-3.5">Project</th>
                <th className="px-4 py-3.5">Category &amp; Stack</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {filteredProjects.map((proj, index) => {
                const coverImg = proj.images?.[0];
                const repoHref = safeExternalHref(proj.repoUrl);
                const demoHref = safeExternalHref(proj.demoUrl);
                return (
                  <tr
                    key={proj.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex items-center gap-1">
                        <span className="w-6 font-mono text-xs text-[#8a8999]">
                          #{proj.displayOrder}
                        </span>
                        <button
                          type="button"
                          disabled={!canReorder || index === 0 || reorderMutation.isPending}
                          onClick={() => handleMoveOrder(proj.id, -1)}
                          aria-label={`Move ${proj.title} up`}
                          className="cursor-pointer rounded-lg border border-white/10 p-1 text-[#b4b3c0] hover:border-[#f8d49a]/40 hover:text-[#f8d49a] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={
                            !canReorder ||
                            index === filteredProjects.length - 1 ||
                            reorderMutation.isPending
                          }
                          onClick={() => handleMoveOrder(proj.id, 1)}
                          aria-label={`Move ${proj.title} down`}
                          className="cursor-pointer rounded-lg border border-white/10 p-1 text-[#b4b3c0] hover:border-[#f8d49a]/40 hover:text-[#f8d49a] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#14131a]">
                          {coverImg ? (
                            <img
                              src={coverImg.src}
                              alt={coverImg.alt || proj.title}
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <ImageIcon className="h-4 w-4 text-[#6f6e80]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-[#f5f5f8]">
                            {proj.title}
                          </p>
                          <p className="max-w-xs truncate text-xs text-[#8a8999]">
                            {proj.cardSummary || proj.subtitle}
                          </p>
                          {(repoHref || demoHref) && (
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                              {repoHref && (
                                <a
                                  href={repoHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#b4b3c0] hover:text-[#f8d49a]"
                                >
                                  <GitHubIcon className="h-3 w-3" />
                                  <span>GitHub</span>
                                </a>
                              )}
                              {demoHref && (
                                <a
                                  href={demoHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#b4b3c0] hover:text-[#f8d49a]"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>Live Demo</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <span className="inline-block rounded-full border border-white/10 bg-[#17161e] px-2.5 py-0.5 text-[11px] font-semibold text-[#d9a49c]">
                        {proj.category}
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {(proj.stack || []).slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-[#b4b3c0]"
                          >
                            {tech}
                          </span>
                        ))}
                        {(proj.stack?.length || 0) > 3 && (
                          <span className="text-[10px] font-mono text-[#f8d49a]">
                            +{proj.stack.length - 3}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            togglePublishMutation.mutate({
                              id: proj.id,
                              published: !proj.published,
                            })
                          }
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                            proj.published
                              ? "border-emerald-400/35 bg-emerald-400/12 text-emerald-300"
                              : "border-white/15 bg-[#17161e] text-[#8a8999]"
                          )}
                        >
                          {proj.published ? (
                            <Eye className="h-3 w-3" />
                          ) : (
                            <EyeOff className="h-3 w-3" />
                          )}
                          <span>{proj.published ? "Published" : "Draft"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            toggleFeatureMutation.mutate({
                              id: proj.id,
                              featured: !proj.featured,
                            })
                          }
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                            proj.featured
                              ? "border-[#f8d49a]/40 bg-[#f8d49a]/15 text-[#f8d49a]"
                              : "border-white/10 bg-[#17161e] text-[#8a8999] hover:text-white"
                          )}
                        >
                          <Flame className="h-3 w-3" />
                          <span>{proj.featured ? "Featured" : "Feature"}</span>
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-right align-middle">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewProject(proj)}
                          title="Preview project modal"
                          aria-label={`Preview ${proj.title}`}
                          className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#d4d3e0] hover:border-[#f8d49a]/45 hover:text-[#f8d49a]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(proj);
                            setFormOpen(true);
                          }}
                          title="Edit project"
                          aria-label={`Edit ${proj.title}`}
                          className="cursor-pointer rounded-xl border border-white/10 bg-[#17161e] p-2 text-[#d4d3e0] hover:border-[#f8d49a]/45 hover:text-[#f8d49a]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(proj)}
                          title="Delete project"
                          aria-label={`Delete ${proj.title}`}
                          className="cursor-pointer rounded-xl border border-[#e06c5a]/25 bg-[#e06c5a]/10 p-2 text-[#ea8a7b] hover:bg-[#e06c5a]/25"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Project Modal */}
      {formOpen && (
        <ProjectFormModal
          key={editingProject?.id || "new"}
          open={formOpen}
          project={editingProject}
          isSaving={saveMutation.isPending}
          isUploadingImage={uploadImageMutation.isPending}
          onClose={() => {
            setFormOpen(false);
            setEditingProject(null);
          }}
          onSave={(payload) => saveMutation.mutate(payload)}
          onPreview={(draft) => setPreviewProject(draft)}
          onUploadImage={(projectId, formData) =>
            uploadImageMutation.mutateAsync({ projectId, formData })
          }
          onDeleteImage={(projectId, imageId) =>
            deleteImageMutation.mutate({ projectId, imageId })
          }
          onSetCoverImage={(projectId, imageId) =>
            setCoverMutation.mutate({ projectId, imageId })
          }
        />
      )}

      {/* Live Preview Modal reusing public ProjectModal */}
      <ProjectModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />

      {/* Destructive Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title}"?`}
        description="This will permanently delete the project and all uploaded screenshots from Supabase Storage."
        confirmLabel="Delete Project"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() =>
          deleteTarget && deleteMutation.mutate(deleteTarget.id)
        }
      />
    </div>
  );
}
