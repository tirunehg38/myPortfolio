import { useState } from "react";
import {
  Check,
  ExternalLink,
  Eye,
  ImagePlus,
  Loader2,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { cn } from "../../lib/cn";
import {
  isValidExternalUrl,
  normalizeExternalUrl,
  safeExternalHref,
} from "../../lib/url";

const CATEGORIES = ["AI & ML", "Full-Stack", "Frontend", "Systems & C++"];
const PREVIEW_THEMES = ["campus", "food", "ecommerce", "calculator", "bank"];

function buildInitialState(project) {
  if (!project) {
    return {
      title: "",
      slug: "",
      subtitle: "",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      featured: false,
      published: true,
      cardSummary: "",
      summary: "",
      highlightsText: "",
      stack: [],
      previewTheme: "campus",
      repoUrl: "",
      demoUrl: "",
    };
  }

  return {
    title: project.title || "",
    slug: project.slug || "",
    subtitle: project.subtitle || "",
    category: project.category || "Full-Stack",
    categories:
      project.categories?.length > 0
        ? project.categories
        : [project.category || "Full-Stack"],
    featured: Boolean(project.featured),
    published: project.published !== false,
    cardSummary: project.cardSummary || "",
    summary: project.summary || "",
    highlightsText: (project.highlights || []).join("\n"),
    stack: project.stack || [],
    previewTheme: project.previewTheme || "campus",
    repoUrl: project.repoUrl || "",
    demoUrl: project.demoUrl || "",
  };
}

export default function ProjectFormModal({
  open,
  project,
  isSaving,
  isUploadingImage,
  onClose,
  onSave,
  onPreview,
  onUploadImage,
  onDeleteImage,
  onSetCoverImage,
}) {
  const [form, setForm] = useState(() => buildInitialState(project));
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  if (!open) return null;

  const isEditing = Boolean(project?.id);

  const handleField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleCategoryTag = (cat) => {
    setForm((prev) => {
      const exists = prev.categories.includes(cat);
      const nextCategories = exists
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat];
      return {
        ...prev,
        categories: nextCategories.length ? nextCategories : [prev.category],
      };
    });
  };

  const handleAddTag = () => {
    const clean = tagInput.trim();
    if (!clean) return;
    if (!form.stack.includes(clean)) {
      handleField("stack", [...form.stack, clean]);
    }
    setTagInput("");
  };

  const handleRemoveTag = (tag) => {
    handleField(
      "stack",
      form.stack.filter((t) => t !== tag)
    );
  };

  const buildPayload = () => {
    const highlights = form.highlightsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const normalizedRepoUrl = normalizeExternalUrl(form.repoUrl);
    const normalizedDemoUrl = normalizeExternalUrl(form.demoUrl);

    return {
      title: form.title.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim().toLowerCase() } : {}),
      subtitle: form.subtitle.trim(),
      category: form.category,
      categories: form.categories.length ? form.categories : [form.category],
      featured: form.featured,
      published: form.published,
      cardSummary: form.cardSummary.trim(),
      summary: form.summary.trim(),
      highlights,
      stack: form.stack,
      previewTheme: form.previewTheme,
      repoUrl: normalizedRepoUrl ?? form.repoUrl.trim(),
      demoUrl: normalizedDemoUrl ?? form.demoUrl.trim(),
    };
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Project title is required.";
    if (!form.category.trim()) nextErrors.category = "Primary category is required.";
    const cleanSlug = form.slug.trim().toLowerCase();
    if (cleanSlug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
      nextErrors.slug = "Slug may only use lowercase letters, numbers, and hyphens.";
    }
    if (!isValidExternalUrl(form.repoUrl)) {
      nextErrors.repoUrl = "Enter a valid GitHub URL (e.g. https://github.com/username/repo).";
    }
    if (!isValidExternalUrl(form.demoUrl)) {
      nextErrors.demoUrl = "Enter a valid Live Demo URL (e.g. https://your-demo.com).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(buildPayload());
  };

  const handlePreviewClick = () => {
    const payload = buildPayload();
    onPreview({
      id: project?.id || "preview-draft",
      ...payload,
      images: project?.images || [],
    });
  };

  const handleSelectImageFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    if (!imageAlt) setImageAlt(`${form.title || "Project"} screenshot`);
  };

  const handleUploadClick = async () => {
    if (!project?.id || !imageFile) return;
    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("altText", imageAlt.trim() || `${form.title} screenshot`);
    formData.append("caption", imageCaption.trim());
    formData.append("isCover", String((project.images?.length || 0) === 0));

    await onUploadImage(project.id, formData);
    setImageFile(null);
    setImagePreviewUrl("");
    setImageCaption("");
    setImageAlt("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-form-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1b1a24] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#1b1a24]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9a49c]">
              {isEditing ? "Edit Project" : "New Project"}
            </p>
            <h3
              id="project-form-title"
              className="text-lg font-extrabold text-[#f8d49a]"
            >
              {isEditing ? project.title : "Create Portfolio Project"}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePreviewClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#252431] px-3 py-2 text-xs font-semibold text-[#f5f5f8] transition-colors hover:border-[#f8d49a]/45 hover:text-[#f8d49a]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#252431] text-[#d4d3e0] hover:text-[#f8d49a]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
                Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleField("title", e.target.value)}
                placeholder="PulseLink"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-[#ea8a7b]">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
                Slug (auto-generated if blank)
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => handleField("slug", e.target.value)}
                placeholder="pulselink"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 font-mono text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              />
              {errors.slug && (
                <p className="mt-1 text-xs text-[#ea8a7b]">{errors.slug}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Subtitle
            </label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => handleField("subtitle", e.target.value)}
              placeholder="AI-Powered Blood Supply Intelligence & Emergency Coordination"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
                Primary Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => handleField("category", e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
                Fallback Visual Theme (when no screenshot)
              </label>
              <select
                value={form.previewTheme}
                onChange={(e) => handleField("previewTheme", e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              >
                {PREVIEW_THEMES.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Category Tags
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const selected = form.categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategoryTag(cat)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                      selected
                        ? "border-[#f8d49a] bg-[#f8d49a]/15 text-[#f8d49a]"
                        : "border-white/10 bg-[#14131a] text-[#8a8999] hover:text-white"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Card Summary (shown on 3D carousel cards)
            </label>
            <textarea
              rows={2}
              value={form.cardSummary}
              onChange={(e) => handleField("cardSummary", e.target.value)}
              placeholder="Concise 1-2 sentence overview..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Full Description (shown inside inspection modal)
            </label>
            <textarea
              rows={4}
              value={form.summary}
              onChange={(e) => handleField("summary", e.target.value)}
              placeholder="Detailed architectural and feature summary..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Key Capabilities (one bullet per line)
            </label>
            <textarea
              rows={4}
              value={form.highlightsText}
              onChange={(e) => handleField("highlightsText", e.target.value)}
              placeholder="REST API backend built with Node.js and Express.js&#10;PostgreSQL relational schema..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
            />
          </div>

          {/* Tech Stack Tags */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]">
              Technology Stack Tags
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder="Add technology (e.g. React, PostgreSQL) and press Enter"
                className="flex-1 rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-[#252431] px-3.5 py-2 text-xs font-semibold text-[#f8d49a] hover:border-[#f8d49a]/50"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>
            {form.stack.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {form.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#252431] px-3 py-1 text-xs text-[#f5f5f8]"
                  >
                    <span>{tech}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tech)}
                      aria-label={`Remove ${tech}`}
                      className="cursor-pointer text-[#8a8999] hover:text-[#ea8a7b]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="project-repo-url"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
                >
                  GitHub Repository URL
                </label>
                {safeExternalHref(form.repoUrl) && (
                  <a
                    href={safeExternalHref(form.repoUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f8d49a] hover:underline"
                  >
                    <span>Test Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <input
                id="project-repo-url"
                type="text"
                inputMode="url"
                value={form.repoUrl}
                onChange={(e) => handleField("repoUrl", e.target.value)}
                onBlur={() => {
                  const normalized = normalizeExternalUrl(form.repoUrl);
                  if (normalized) handleField("repoUrl", normalized);
                }}
                placeholder="https://github.com/..."
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              />
              {errors.repoUrl && (
                <p className="mt-1 text-xs text-[#ea8a7b]">{errors.repoUrl}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="project-demo-url"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
                >
                  Live Demo URL
                </label>
                {safeExternalHref(form.demoUrl) && (
                  <a
                    href={safeExternalHref(form.demoUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f8d49a] hover:underline"
                  >
                    <span>Test Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <input
                id="project-demo-url"
                type="text"
                inputMode="url"
                value={form.demoUrl}
                onChange={(e) => handleField("demoUrl", e.target.value)}
                onBlur={() => {
                  const normalized = normalizeExternalUrl(form.demoUrl);
                  if (normalized) handleField("demoUrl", normalized);
                }}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8] focus:border-[#f8d49a]/60 focus:outline-none"
              />
              {errors.demoUrl && (
                <p className="mt-1 text-xs text-[#ea8a7b]">{errors.demoUrl}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 rounded-2xl border border-white/10 bg-[#14131a]/80 p-4">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#f5f5f8]">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => handleField("published", e.target.checked)}
                className="h-4 w-4 accent-[#f8d49a]"
              />
              <span>Published (visible on public portfolio)</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#f5f5f8]">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => handleField("featured", e.target.checked)}
                className="h-4 w-4 accent-[#f8d49a]"
              />
              <span>Featured Project</span>
            </label>
          </div>

          {/* Screenshots Section */}
          <div className="rounded-2xl border border-white/10 bg-[#14131a]/80 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-[#f5f5f8]">
                  Project Screenshots (Supabase Storage)
                </h4>
                <p className="text-xs text-[#8a8999]">
                  {isEditing
                    ? "Upload JPEG, PNG, WebP, or GIF screenshots (max 5 MB)."
                    : "Save the project first, then upload screenshots here."}
                </p>
              </div>
            </div>

            {isEditing && (
              <>
                {project.images?.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.images.map((img) => (
                      <div
                        key={img.id}
                        className="overflow-hidden rounded-xl border border-white/10 bg-[#201f29]"
                      >
                        <img
                          src={img.src}
                          alt={img.alt || project.title}
                          className="h-36 w-full object-cover object-top"
                        />
                        <div className="flex items-center justify-between gap-2 p-2.5 text-xs">
                          <span className="truncate text-[#b4b3c0]">
                            {img.caption || img.alt || "Screenshot"}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSetCoverImage(project.id, img.id)}
                              title={img.isCover ? "Cover image" : "Set as cover"}
                              className={cn(
                                "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold",
                                img.isCover
                                  ? "border-[#f8d49a]/40 bg-[#f8d49a]/15 text-[#f8d49a]"
                                  : "border-white/10 text-[#8a8999] hover:text-white"
                              )}
                            >
                              {img.isCover ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Star className="h-3 w-3" />
                              )}
                              <span>{img.isCover ? "Cover" : "Set Cover"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onDeleteImage(project.id, img.id)}
                              aria-label="Delete screenshot"
                              className="cursor-pointer rounded-lg border border-[#e06c5a]/30 bg-[#e06c5a]/10 p-1 text-[#ea8a7b] hover:bg-[#e06c5a]/25"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-4 space-y-3 rounded-xl border border-dashed border-white/15 bg-[#1b1a23] p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#252431] px-3.5 py-2 text-xs font-semibold text-[#f5f5f8] hover:border-[#f8d49a]/50 hover:text-[#f8d49a]">
                      <ImagePlus className="h-4 w-4" />
                      <span>Choose Image</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleSelectImageFile}
                        className="sr-only"
                      />
                    </label>
                    {imageFile && (
                      <span className="text-xs text-[#b4b3c0]">
                        {imageFile.name}
                      </span>
                    )}
                  </div>

                  {imagePreviewUrl && (
                    <div className="space-y-3">
                      <img
                        src={imagePreviewUrl}
                        alt="Upload preview"
                        className="max-h-44 rounded-xl border border-white/10 object-contain"
                      />
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={imageAlt}
                          onChange={(e) => setImageAlt(e.target.value)}
                          placeholder="Alt text (accessibility)"
                          className="rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs text-[#f5f5f8]"
                        />
                        <input
                          type="text"
                          value={imageCaption}
                          onChange={(e) => setImageCaption(e.target.value)}
                          placeholder="Caption (optional)"
                          className="rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs text-[#f5f5f8]"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={isUploadingImage}
                        onClick={handleUploadClick}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2 text-xs font-bold text-[#17161e] hover:bg-[#fbe0b3] disabled:opacity-50"
                      >
                        {isUploadingImage ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {isUploadingImage
                            ? "Uploading..."
                            : "Upload Screenshot"}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-white/10 bg-[#252431] px-4 py-2.5 text-xs font-semibold text-[#d4d3e0] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-5 py-2.5 text-xs font-bold text-[#17161e] shadow-[0_8px_22px_rgba(248,212,154,0.25)] hover:bg-[#fbe0b3] disabled:opacity-50"
            >
              {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>
                {isSaving
                  ? "Saving..."
                  : isEditing
                    ? "Save Changes"
                    : "Create Project"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
