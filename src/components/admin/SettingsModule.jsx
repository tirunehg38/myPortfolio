import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Globe,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./toastContext";

const SECTION_KEYS = [
  { key: "hero", label: "Hero Section" },
  { key: "skills", label: "Technical Skills" },
  { key: "projects", label: "Projects 3D Carousel" },
  { key: "journey", label: "Engineering Journey" },
  { key: "resume", label: "Resume / CV" },
  { key: "contact", label: "Contact Form" },
];

function SettingsEditor({
  initialSettings,
  socialLinks,
  isSavingSettings,
  onSaveSettings,
  onCreateSocial,
  onUpdateSocial,
  onDeleteSocial,
}) {
  const [form, setForm] = useState(() => ({
    siteTitle: initialSettings.siteTitle || "",
    metaDescription: initialSettings.metaDescription || "",
    ogImageUrl: initialSettings.ogImageUrl || "",
    footerText: initialSettings.footerText || "",
    footerSubtext: initialSettings.footerSubtext || "",
    contactEmail: initialSettings.contactEmail || "",
    sectionVisibility: initialSettings.sectionVisibility || {
      hero: true,
      skills: true,
      projects: true,
      journey: true,
      resume: true,
      contact: true,
    },
    navigationLabels: initialSettings.navigationLabels || [],
  }));

  const [newLink, setNewLink] = useState({
    platform: "",
    label: "",
    handle: "",
    url: "",
    iconKey: "",
    placement: "all",
    isVisible: true,
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleToggleSection = (key) => {
    setForm((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [key]: !prev.sectionVisibility[key],
      },
    }));
  };

  const handleNavLabelChange = (idx, value) => {
    setForm((prev) => {
      const next = [...prev.navigationLabels];
      next[idx] = { ...next[idx], label: value };
      return { ...prev, navigationLabels: next };
    });
  };

  const handleSubmitSettings = (e) => {
    e.preventDefault();
    onSaveSettings({
      ...form,
      sectionMeta: initialSettings.sectionMeta,
    });
  };

  const inferPlatformFromUrl = (url = "") => {
    const lower = url.toLowerCase();
    if (lower.includes("github.com")) return { platform: "github", label: "GitHub" };
    if (lower.includes("linkedin.com")) return { platform: "linkedin", label: "LinkedIn" };
    if (lower.includes("t.me") || lower.includes("telegram")) return { platform: "telegram", label: "Telegram" };
    if (lower.includes("x.com") || lower.includes("twitter.com")) return { platform: "twitter", label: "X / Twitter" };
    return null;
  };

  const handleAddSocial = async (e) => {
    e.preventDefault();
    if (!newLink.label.trim() || !newLink.url.trim()) return;
    const inferred = inferPlatformFromUrl(newLink.url);
    const platform = (newLink.platform.trim() || inferred?.platform || newLink.label.trim()).toLowerCase();
    await onCreateSocial({
      ...newLink,
      platform,
      iconKey: platform,
      label: newLink.label.trim(),
      url: newLink.url.trim(),
    });
    setNewLink({
      platform: "",
      label: "",
      handle: "",
      url: "",
      iconKey: "",
      placement: "all",
      isVisible: true,
    });
  };

  const startEditingLink = (link) => {
    setEditingId(link.id);
    setEditForm({
      platform: link.platform || "",
      label: link.label || "",
      handle: link.handle || "",
      url: link.url || "",
      iconKey: link.iconKey || link.platform || "link",
      placement: link.placement || "all",
      isVisible: link.isVisible !== false,
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingId || !editForm || !editForm.label.trim() || !editForm.url.trim()) return;
    const platform = (editForm.platform.trim() || editForm.label.trim()).toLowerCase();
    await onUpdateSocial(editingId, {
      ...editForm,
      platform,
      iconKey: platform,
      label: editForm.label.trim(),
      url: editForm.url.trim(),
    });
    setEditingId(null);
    setEditForm(null);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmitSettings}
        className="space-y-6 rounded-2xl border border-white/10 bg-[#201f29]/95 p-6"
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Globe className="h-4 w-4 text-[#f8d49a]" />
          <h3 className="text-sm font-bold text-[#f5f5f8]">
            SEO Metadata, Footer &amp; Navigation
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              SEO Page Title *
            </label>
            <input
              type="text"
              required
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Contact Email
            </label>
            <input
              type="email"
              value={form.contactEmail}
              onChange={(e) =>
                setForm({ ...form, contactEmail: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            SEO Meta Description
          </label>
          <textarea
            rows={2}
            value={form.metaDescription}
            onChange={(e) =>
              setForm({ ...form, metaDescription: e.target.value })
            }
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Footer Primary Name / Text
            </label>
            <input
              type="text"
              value={form.footerText}
              onChange={(e) => setForm({ ...form, footerText: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Footer Copyright Subtext
            </label>
            <input
              type="text"
              value={form.footerSubtext}
              onChange={(e) =>
                setForm({ ...form, footerSubtext: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        {/* Section Visibility */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            Public Section Visibility
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SECTION_KEYS.map(({ key, label }) => (
              <label
                key={key}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#14131a] px-3 py-2.5 text-xs font-medium text-[#f5f5f8]"
              >
                <input
                  type="checkbox"
                  checked={form.sectionVisibility[key] !== false}
                  onChange={() => handleToggleSection(key)}
                  className="h-4 w-4 accent-[#f8d49a]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation Labels */}
        {form.navigationLabels.length > 0 && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Navbar Labels
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {form.navigationLabels.map((nav, idx) => (
                <div key={nav.key} className="space-y-1">
                  <span className="block text-[10px] font-mono text-[#8a8999]">
                    {nav.href}
                  </span>
                  <input
                    type="text"
                    value={nav.label}
                    onChange={(e) => handleNavLabelChange(idx, e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-xs text-[#f5f5f8]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end border-t border-white/10 pt-4">
          <button
            type="submit"
            disabled={isSavingSettings}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-5 py-2.5 text-xs font-bold text-[#17161e] hover:bg-[#fbe0b3] disabled:opacity-50"
          >
            {isSavingSettings ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{isSavingSettings ? "Saving..." : "Save Site Settings"}</span>
          </button>
        </div>
      </form>

      {/* Social Links Manager */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-[#201f29]/95 p-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Link2 className="h-4 w-4 text-[#f8d49a]" />
          <h3 className="text-sm font-bold text-[#f5f5f8]">Social Links</h3>
        </div>

        <div className="space-y-2.5">
          {socialLinks.map((link) => {
            const isEditing = editingId === link.id && editForm;
            if (isEditing) {
              return (
                <form
                  key={link.id}
                  onSubmit={handleSaveEdit}
                  className="grid grid-cols-1 gap-3 rounded-xl border border-[#f8d49a]/40 bg-[#14131a] p-4 sm:grid-cols-6"
                >
                  <input
                    type="text"
                    required
                    placeholder="Platform (e.g. github)"
                    value={editForm.platform}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        platform: e.target.value,
                        iconKey: e.target.value.toLowerCase(),
                      })
                    }
                    className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Label (e.g. GitHub)"
                    value={editForm.label}
                    onChange={(e) =>
                      setEditForm({ ...editForm, label: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8]"
                  />
                  <input
                    type="url"
                    required
                    placeholder="https://..."
                    value={editForm.url}
                    onChange={(e) =>
                      setEditForm({ ...editForm, url: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8] sm:col-span-2"
                  />
                  <select
                    value={editForm.placement}
                    onChange={(e) =>
                      setEditForm({ ...editForm, placement: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#1b1a23] px-2 py-2 text-xs text-[#f5f5f8]"
                  >
                    <option value="all">All</option>
                    <option value="navbar">Navbar</option>
                    <option value="footer">Footer</option>
                    <option value="hero">Hero</option>
                  </select>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#f8d49a] px-3 py-2 text-xs font-bold text-[#17161e]"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setEditForm(null);
                      }}
                      aria-label="Cancel editing"
                      className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/10 p-2 text-xs text-[#b4b3c0] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              );
            }

            return (
              <div
                key={link.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#14131a] px-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[#f5f5f8]">
                    {link.label}{" "}
                    <span className="ml-1.5 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase text-[#d9a49c]">
                      {link.placement}
                    </span>
                  </p>
                  <p className="truncate text-xs text-[#8a8999]">{link.url}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEditingLink(link)}
                    aria-label={`Edit ${link.label}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-[#b4b3c0] hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSocial(link.id, {
                        platform: link.platform,
                        label: link.label,
                        handle: link.handle,
                        url: link.url,
                        iconKey: link.iconKey,
                        placement: link.placement,
                        isVisible: !link.isVisible,
                      })
                    }
                    className="cursor-pointer rounded-lg border border-white/10 px-2.5 py-1 text-xs text-[#b4b3c0] hover:text-[#f8d49a]"
                  >
                    {link.isVisible ? "Visible" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(link)}
                    aria-label={`Delete ${link.label}`}
                    className="cursor-pointer rounded-lg border border-[#e06c5a]/25 bg-[#e06c5a]/10 p-1.5 text-[#ea8a7b]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleAddSocial}
          className="grid grid-cols-1 gap-3 rounded-xl border border-dashed border-white/15 bg-[#14131a] p-4 sm:grid-cols-5"
        >
          <input
            type="text"
            required
            placeholder="Platform (e.g. github)"
            value={newLink.platform}
            onChange={(e) =>
              setNewLink({
                ...newLink,
                platform: e.target.value,
                iconKey: e.target.value.toLowerCase(),
              })
            }
            className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8]"
          />
          <input
            type="text"
            required
            placeholder="Label (e.g. GitHub)"
            value={newLink.label}
            onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8]"
          />
          <input
            type="url"
            required
            placeholder="https://..."
            value={newLink.url}
            onChange={(e) => {
              const nextUrl = e.target.value;
              const inferred = inferPlatformFromUrl(nextUrl);
              setNewLink((prev) => ({
                ...prev,
                url: nextUrl,
                platform: prev.platform || inferred?.platform || "",
                iconKey: prev.iconKey || inferred?.platform || "",
                label: prev.label || inferred?.label || "",
              }));
            }}
            className="rounded-xl border border-white/10 bg-[#1b1a23] px-3 py-2 text-xs text-[#f5f5f8] sm:col-span-2"
          />
          <div className="flex gap-2">
            <select
              value={newLink.placement}
              onChange={(e) =>
                setNewLink({ ...newLink, placement: e.target.value })
              }
              className="flex-1 rounded-xl border border-white/10 bg-[#1b1a23] px-2 py-2 text-xs text-[#f5f5f8]"
            >
              <option value="all">All</option>
              <option value="navbar">Navbar</option>
              <option value="footer">Footer</option>
              <option value="hero">Hero</option>
            </select>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#f8d49a] px-3 py-2 text-xs font-bold text-[#17161e]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.label}"?`}
        description="This social link will be permanently removed."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget) {
            await onDeleteSocial(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}

export default function SettingsModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: () => adminApi.getSettings(),
  });

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "settings"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const saveMutation = useMutation({
    mutationFn: (payload) => adminApi.updateSettings(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success("Site settings saved.");
    },
    onError: (err) => toast.error(err.message),
  });

  const createSocialMutation = useMutation({
    mutationFn: (payload) => adminApi.createSocialLink(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success("Social link added.");
    },
    onError: (err) => toast.error(err.message),
  });

  const updateSocialMutation = useMutation({
    mutationFn: ({ id, payload }) => adminApi.updateSocialLink(id, payload),
    onSuccess: () => {
      invalidateAll();
      toast.success("Social link updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteSocialMutation = useMutation({
    mutationFn: (id) => adminApi.deleteSocialLink(id),
    onSuccess: () => {
      invalidateAll();
      toast.success("Social link deleted.");
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) {
    return (
      <div className="h-80 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70" />
    );
  }

  if (isError) {
    return (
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
    );
  }

  return (
    <SettingsEditor
      key={data.settings.updatedAt || "settings"}
      initialSettings={data.settings}
      socialLinks={data.socialLinks || []}
      isSavingSettings={saveMutation.isPending}
      onSaveSettings={(payload) => saveMutation.mutate(payload)}
      onCreateSocial={(payload) => createSocialMutation.mutateAsync(payload)}
      onUpdateSocial={(id, payload) =>
        updateSocialMutation.mutateAsync({ id, payload })
      }
      onDeleteSocial={(id) => deleteSocialMutation.mutateAsync(id)}
    />
  );
}
