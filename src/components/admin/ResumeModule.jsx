import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Download,
  FileText,
  Loader2,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./toastContext";

function ResumeForm({
  initialResume,
  isSaving,
  isUploading,
  isDeleting,
  onSave,
  onUpload,
  onDeleteFile,
}) {
  const [form, setForm] = useState(() => ({
    resumeUrl: initialResume.resumeUrl || "",
    resumeFileName: initialResume.resumeFileName || "Resume.pdf",
    resumeFileSize: initialResume.resumeFileSize || "",
    resumeVisible: initialResume.resumeVisible !== false,
    resumeCtaHeading: initialResume.resumeCtaHeading || "",
    resumeCtaDescription: initialResume.resumeCtaDescription || "",
    resumeHighlights: initialResume.resumeHighlights || [],
  }));
  const [pdfFile, setPdfFile] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(false);

  const handleHighlightChange = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.resumeHighlights];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, resumeHighlights: next };
    });
  };

  const handleSelectPdf = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) setPdfFile(file);
  };

  const handleUploadPdf = async () => {
    if (!pdfFile) return;
    const fd = new FormData();
    fd.append("resume", pdfFile);
    await onUpload(fd);
    setPdfFile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="space-y-6">
      {/* CV File Upload Card */}
      <div className="rounded-2xl border border-white/10 bg-[#201f29]/95 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#364d64] bg-[#223243]/85 text-[#f8d49a]">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#f5f5f8]">
                CV / Resume PDF File (Supabase Storage)
              </h3>
              <p className="mt-0.5 text-xs text-[#a8a7b5]">
                {initialResume.resumeUrl
                  ? `Active file: ${initialResume.resumeFileName} ${initialResume.resumeFileSize ? `(${initialResume.resumeFileSize})` : ""}`
                  : "No PDF uploaded yet. Upload a PDF or specify an external download link below."}
              </p>
            </div>
          </div>

          {initialResume.resumeUrl && (
            <div className="flex items-center gap-2">
              <a
                href={initialResume.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#14131a] px-3 py-2 text-xs font-semibold text-[#f8d49a] hover:border-[#f8d49a]/45"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Open PDF</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#e06c5a]/30 bg-[#e06c5a]/10 px-3 py-2 text-xs font-semibold text-[#ea8a7b]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-white/15 bg-[#14131a] p-4">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#252431] px-3.5 py-2 text-xs font-semibold text-[#f5f5f8] hover:border-[#f8d49a]/45 hover:text-[#f8d49a]">
            <Upload className="h-4 w-4" />
            <span>Choose PDF (max 10 MB)</span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleSelectPdf}
              className="sr-only"
            />
          </label>

          {pdfFile && (
            <>
              <span className="text-xs text-[#b4b3c0]">{pdfFile.name}</span>
              <button
                type="button"
                disabled={isUploading}
                onClick={handleUploadPdf}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f8d49a] px-4 py-2 text-xs font-bold text-[#17161e] disabled:opacity-50"
              >
                {isUploading && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                )}
                <span>{isUploading ? "Uploading..." : "Upload & Replace CV"}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Metadata & Visibility Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-white/10 bg-[#201f29]/95 p-6"
      >
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#f5f5f8]">
          <input
            type="checkbox"
            checked={form.resumeVisible}
            onChange={(e) =>
              setForm({ ...form, resumeVisible: e.target.checked })
            }
            className="h-4 w-4 accent-[#f8d49a]"
          />
          <span>Show Resume section and download on public portfolio</span>
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Direct / Custom Download URL
            </label>
            <input
              type="text"
              value={form.resumeUrl}
              onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
              placeholder="https://... or /resume.pdf"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Download File Name
            </label>
            <input
              type="text"
              value={form.resumeFileName}
              onChange={(e) =>
                setForm({ ...form, resumeFileName: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            CTA Card Heading *
          </label>
          <input
            type="text"
            required
            value={form.resumeCtaHeading}
            onChange={(e) =>
              setForm({ ...form, resumeCtaHeading: e.target.value })
            }
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
            CTA Card Description
          </label>
          <textarea
            rows={2}
            value={form.resumeCtaDescription}
            onChange={(e) =>
              setForm({ ...form, resumeCtaDescription: e.target.value })
            }
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#14131a] px-3.5 py-2.5 text-sm text-[#f5f5f8]"
          />
        </div>

        {form.resumeHighlights.length > 0 && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b4b3c0]">
              Resume Highlight Cards
            </p>
            <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-3">
              {form.resumeHighlights.map((hl, idx) => (
                <div
                  key={hl.id || idx}
                  className="space-y-2 rounded-xl border border-white/10 bg-[#14131a] p-3"
                >
                  <input
                    type="text"
                    value={hl.eyebrow}
                    onChange={(e) =>
                      handleHighlightChange(idx, "eyebrow", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1b1a23] px-2.5 py-1 text-[11px] uppercase text-[#d9a49c]"
                  />
                  <input
                    type="text"
                    value={hl.title}
                    onChange={(e) =>
                      handleHighlightChange(idx, "title", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1b1a23] px-2.5 py-1.5 text-xs font-bold text-[#f5f5f8]"
                  />
                  <input
                    type="text"
                    value={hl.subtitle}
                    onChange={(e) =>
                      handleHighlightChange(idx, "subtitle", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1b1a23] px-2.5 py-1 text-xs text-[#a8a7b5]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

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
            <span>{isSaving ? "Saving..." : "Save Resume Settings"}</span>
          </button>
        </div>
      </form>

      <ConfirmDialog
        open={confirmRemove}
        title="Remove uploaded CV file?"
        description="This will remove the uploaded PDF file from Supabase Storage and clear the active download link."
        confirmLabel="Remove CV"
        isPending={isDeleting}
        onCancel={() => setConfirmRemove(false)}
        onConfirm={async () => {
          await onDeleteFile();
          setConfirmRemove(false);
        }}
      />
    </div>
  );
}

export default function ResumeModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "resume"],
    queryFn: () => adminApi.getResume(),
  });

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "resume"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "profile"] });
    queryClient.invalidateQueries({ queryKey: ["public"] });
  };

  const saveMutation = useMutation({
    mutationFn: (payload) => adminApi.updateResume(payload),
    onSuccess: () => {
      invalidateAll();
      toast.success("Resume settings saved.");
    },
    onError: (err) => toast.error(err.message),
  });

  const uploadMutation = useMutation({
    mutationFn: (fd) => adminApi.uploadResume(fd),
    onSuccess: () => {
      invalidateAll();
      toast.success("CV uploaded to Supabase Storage.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: () => adminApi.deleteResumeFile(),
    onSuccess: () => {
      invalidateAll();
      toast.success("CV file removed.");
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
    <ResumeForm
      key={`${data.resume.resumeUrl}-${data.resume.resumeVisible}`}
      initialResume={data.resume}
      isSaving={saveMutation.isPending}
      isUploading={uploadMutation.isPending}
      isDeleting={deleteMutation.isPending}
      onSave={(payload) => saveMutation.mutate(payload)}
      onUpload={(fd) => uploadMutation.mutateAsync(fd)}
      onDeleteFile={() => deleteMutation.mutateAsync()}
    />
  );
}
