import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Loader2, Save, Upload } from "lucide-react";
import { adminApi } from "../../lib/api";
import { useToast } from "./toastContext";

function ProfileForm({
  initialProfile,
  onSave,
  isSaving,
  onUploadPhoto,
  isUploadingPhoto,
}) {
  const [form, setForm] = useState(() => ({
    brand: initialProfile.brand || "",
    brandPrimary: initialProfile.brandPrimary || "",
    brandAccent: initialProfile.brandAccent || "",
    initials: initialProfile.initials || "",
    name: initialProfile.name || "",
    shortName: initialProfile.shortName || "",
    role: initialProfile.role || "",
    eyebrow: initialProfile.eyebrow || "",
    greetingPrefix: initialProfile.greetingPrefix || "",
    greetingName: initialProfile.greetingName || "",
    headline: initialProfile.headline || "",
    summary: initialProfile.summary || "",
    primaryCtaLabel: initialProfile.primaryCtaLabel || "",
    primaryCtaHref: initialProfile.primaryCtaHref || "#projects",
    secondaryCtaLabel: initialProfile.secondaryCtaLabel || "",
    secondaryCtaHref: initialProfile.secondaryCtaHref || "#contact",
    lanyardTag: initialProfile.lanyardTag || "",
    badgeNumber: initialProfile.badgeNumber || "#01",
    badgeIssuedText: initialProfile.badgeIssuedText || "",
    badgeHint: initialProfile.badgeHint || "",
    phone: initialProfile.phone || "",
    email: initialProfile.email || "",
    location: initialProfile.location || "",
    availability: initialProfile.availability || "",
    heroStats:
      initialProfile.heroStats?.length > 0
        ? initialProfile.heroStats
        : [
            { value: "15+", label: "BUILT PROJECTS", tone: "light" },
            { value: "Full-Stack", label: "SPECIALIZATION", tone: "peach" },
            { value: "100%", label: "DEDICATED", tone: "coral" },
          ],
  }));

  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const handleStatChange = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.heroStats];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, heroStats: next };
    });
  };

  const handleSelectPhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handlePhotoUpload = async () => {
    if (!photoFile) return;
    const fd = new FormData();
    fd.append("photo", photoFile);
    await onUploadPhoto(fd);
    setPhotoFile(null);
    setPhotoPreview("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      photoUrl: initialProfile.photoUrl,
      qrCodeUrl: initialProfile.qrCodeUrl,
    });
  };

  return (
    <div className="space-y-6">
      {/* Profile Image Upload Card */}
      <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#201f29]/95 p-6 sm:flex-row sm:items-center">
        <div className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#14131a]">
          <img
            src={photoPreview || initialProfile.photoUrl}
            alt={initialProfile.name}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex-1 space-y-2">
          <h3 className="text-sm font-bold text-[#f5f5f8]">
            Profile &amp; 3D Badge Photo
          </h3>
          <p className="text-xs text-[#a8a7b5]">
            Upload a new portrait photo (JPEG, PNG, WebP). It updates both your
            3D lanyard badge and fallback hero card via Supabase Storage.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#14131a] px-3.5 py-2 text-xs font-semibold text-[#f5f5f8] hover:border-[#f8d49a]/45 hover:text-[#f8d49a]">
              <ImagePlus className="h-4 w-4" />
              <span>Select Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleSelectPhoto}
                className="sr-only"
              />
            </label>
            {photoFile && (
              <button
                type="button"
                disabled={isUploadingPhoto}
                onClick={handlePhotoUpload}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2 text-xs font-bold text-[#17161e] disabled:opacity-50"
              >
                {isUploadingPhoto ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>{isUploadingPhoto ? "Uploading..." : "Upload Photo"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Profile & Hero Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-white/10 bg-[#201f29]/95 p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Role / Headline *
            </label>
            <input
              type="text"
              required
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value,
                  headline: e.target.value,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Brand Primary
            </label>
            <input
              type="text"
              value={form.brandPrimary}
              onChange={(e) =>
                setForm({
                  ...form,
                  brandPrimary: e.target.value,
                  brand: `${e.target.value} ${form.brandAccent}`.trim(),
                })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Brand Accent
            </label>
            <input
              type="text"
              value={form.brandAccent}
              onChange={(e) =>
                setForm({
                  ...form,
                  brandAccent: e.target.value,
                  brand: `${form.brandPrimary} ${e.target.value}`.trim(),
                })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Hero Eyebrow
            </label>
            <input
              type="text"
              value={form.eyebrow}
              onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Greeting Prefix
            </label>
            <input
              type="text"
              value={form.greetingPrefix}
              onChange={(e) =>
                setForm({ ...form, greetingPrefix: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Highlighted Greeting Name
            </label>
            <input
              type="text"
              value={form.greetingName}
              onChange={(e) =>
                setForm({ ...form, greetingName: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            Hero Introduction Summary *
          </label>
          <textarea
            rows={3}
            required
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Primary Button Label
            </label>
            <input
              type="text"
              value={form.primaryCtaLabel}
              onChange={(e) =>
                setForm({ ...form, primaryCtaLabel: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Primary Button Link
            </label>
            <input
              type="text"
              value={form.primaryCtaHref}
              onChange={(e) =>
                setForm({ ...form, primaryCtaHref: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Secondary Button Label
            </label>
            <input
              type="text"
              value={form.secondaryCtaLabel}
              onChange={(e) =>
                setForm({ ...form, secondaryCtaLabel: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Secondary Button Link
            </label>
            <input
              type="text"
              value={form.secondaryCtaHref}
              onChange={(e) =>
                setForm({ ...form, secondaryCtaHref: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        {/* Hero Metrics */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            Hero Highlight Metrics
          </p>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {form.heroStats.map((stat, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-xl border border-white/10 bg-[#14131a] p-3"
              >
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) =>
                    handleStatChange(idx, "value", e.target.value)
                  }
                  placeholder="15+"
                  className="w-full rounded-lg border border-white/10 bg-[#1b1a23] px-2.5 py-1.5 text-sm font-bold text-[#f8d49a]"
                />
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) =>
                    handleStatChange(idx, "label", e.target.value)
                  }
                  placeholder="BUILT PROJECTS"
                  className="w-full rounded-lg border border-white/10 bg-[#1b1a23] px-2.5 py-1.5 text-xs text-[#b4b3c0]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3D Badge & Contact Metadata */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Lanyard Strap Label
            </label>
            <input
              type="text"
              value={form.lanyardTag}
              onChange={(e) => setForm({ ...form, lanyardTag: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Badge Hint
            </label>
            <input
              type="text"
              value={form.badgeHint}
              onChange={(e) => setForm({ ...form, badgeHint: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Badge Phone
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Badge Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3 py-2 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-white/10 pt-4">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-5 py-2.5 text-xs font-bold text-[#17161e] hover:bg-[#fbe0b3] disabled:opacity-50"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{isSaving ? "Saving..." : "Save Profile & Hero"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ProfileModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "profile"],
    queryFn: () => adminApi.getProfile(),
  });

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "profile"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const updateMutation = useMutation({
    mutationFn: (payload) => adminApi.updateProfile(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success("Profile & Hero settings updated.");
    },
    onError: (err) => toast.error(err.message),
  });

  const photoMutation = useMutation({
    mutationFn: (formData) => adminApi.uploadProfilePhoto(formData),
    onSuccess: () => {
      invalidateAll();
      toast.success("Profile image uploaded to Supabase Storage.");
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
    <ProfileForm
      key={data.profile.updatedAt || "profile"}
      initialProfile={data.profile}
      isSaving={updateMutation.isPending}
      isUploadingPhoto={photoMutation.isPending}
      onSave={(payload) => updateMutation.mutate(payload)}
      onUploadPhoto={(fd) => photoMutation.mutateAsync(fd)}
    />
  );
}
