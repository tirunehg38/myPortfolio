import { useEffect, useRef, useState } from "react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { profile } from "../data/profile";
import {
  resumeDocument,
  resumeHighlights,
  resumeSectionMeta,
} from "../data/resume";
import {
  formatFileSize,
  loadStoredResume,
  saveStoredResume,
} from "../lib/resumeStorage";
import { cn } from "../lib/cn";

const HIGHLIGHT_ACCENTS = {
  coral: "border-[#e06c5a]/25 bg-[#e06c5a]/15 text-[#e88c7d]",
  peach: "border-[#f8d49a]/25 bg-[#f8d49a]/15 text-[#f8d49a]",
};

function HighlightIcon({ iconKey }) {
  if (iconKey === "layers") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      </svg>
    );
  }

  if (iconKey === "code") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m10 10-2 2 2 2" />
        <path d="m14 10 2 2-2 2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function PdfFileIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M8 16h8" />
      <path d="M8 12h4" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function Resume() {
  const [showPreview, setShowPreview] = useState(false);
  const [attachedResume, setAttachedResume] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const fileInputRef = useRef(null);
  const activeBlobUrlRef = useRef("");

  const staticPdfUrl = (resumeDocument.pdfUrl || profile.resumeUrl || "").trim();

  useEffect(() => {
    let cancelled = false;

    loadStoredResume()
      .then((record) => {
        if (cancelled || !record?.buffer) return;
        const blob = new Blob([record.buffer], {
          type: record.type || "application/pdf",
        });
        const url = URL.createObjectURL(blob);
        activeBlobUrlRef.current = url;
        setAttachedResume({
          url,
          name: record.name,
          size: record.size,
        });
      })
      .catch(() => {
        // Ignore IndexedDB unavailability in restricted environments
      });

    return () => {
      cancelled = true;
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = "";
      }
    };
  }, []);

  const activePdfUrl = attachedResume?.url || staticPdfUrl;
  const activeFileName = attachedResume?.name || resumeDocument.pdfFileName;
  const activeSizeLabel = attachedResume?.size
    ? formatFileSize(attachedResume.size)
    : resumeDocument.pdfSizeLabel;
  const hasPdfFile = Boolean(activePdfUrl);

  const handleAttachClick = () => {
    setStatusMessage("");
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setStatusMessage("Please select a valid PDF file (.pdf).");
      return;
    }

    try {
      setStatusMessage("");
      const record = await saveStoredResume(file);
      const blob = new Blob([record.buffer], {
        type: record.type || "application/pdf",
      });
      const nextUrl = URL.createObjectURL(blob);

      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
      }
      activeBlobUrlRef.current = nextUrl;

      setAttachedResume({
        url: nextUrl,
        name: record.name,
        size: record.size,
      });
    } catch {
      setStatusMessage("Could not attach the selected PDF. Please try again.");
    }
  };

  const handlePreviewToggle = () => {
    if (!hasPdfFile) {
      setStatusMessage(resumeDocument.emptyNotice);
      return;
    }
    setStatusMessage("");
    setShowPreview((prev) => !prev);
  };

  const handleMissingDownload = () => {
    setStatusMessage(resumeDocument.emptyNotice);
  };

  const downloadLabel = activeSizeLabel
    ? `${resumeDocument.downloadButtonLabel} (${activeSizeLabel})`
    : resumeDocument.downloadButtonLabel;

  return (
    <section id="resume" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={resumeSectionMeta.eyebrow}
          title={resumeSectionMeta.title}
          accentTitle={resumeSectionMeta.accentTitle}
          description={resumeSectionMeta.description}
        />

        {/* 3 Summary Highlight Cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
          {resumeHighlights.map(
            ({ id, eyebrow, title, subtitle, iconKey, accent }) => (
              <article
                key={id}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#201f29]/90 p-5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f8d49a]/40"
              >
                <span
                  className={cn(
                    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                    HIGHLIGHT_ACCENTS[accent] ?? HIGHLIGHT_ACCENTS.coral
                  )}
                >
                  <HighlightIcon iconKey={iconKey} />
                </span>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b9aab]">
                    {eyebrow}
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug text-[#f5f5f8]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#a8a7b5]">
                    {subtitle}
                  </p>
                </div>
              </article>
            )
          )}
        </div>

        {/* Central Resume Preview & Download Card */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-[#201f29]/90 px-6 py-8 text-center shadow-[0_16px_44px_rgba(0,0,0,0.36)] sm:px-10 sm:py-10">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Upload resume PDF file"
          />

          <button
            type="button"
            onClick={handleAttachClick}
            title="Click to attach or change your Resume PDF"
            aria-label="Attach or change resume PDF"
            className="mx-auto inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-[#364d64] bg-[#223243]/85 text-[#f8d49a] shadow-inner transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f8d49a]/65 hover:bg-[#2a3e54] hover:shadow-[0_8px_22px_rgba(248,212,154,0.18)]"
          >
            <PdfFileIcon />
          </button>

          <h3 className="mt-5 text-lg font-bold tracking-tight text-[#f5f5f8] sm:text-xl">
            {resumeDocument.ctaHeading}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#a8a7b5]">
            {resumeDocument.ctaDescription}
          </p>

          {statusMessage && (
            <p role="alert" className="mt-3 text-xs font-medium text-[#ea8a7b]">
              {statusMessage}
            </p>
          )}

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              size="md"
              aria-expanded={showPreview && hasPdfFile}
              aria-controls="resume-preview-panel"
              onClick={handlePreviewToggle}
              className="w-full sm:w-auto"
            >
              <EyeIcon />
              <span>
                {showPreview && hasPdfFile
                  ? resumeDocument.hidePreviewButtonLabel
                  : resumeDocument.previewButtonLabel}
              </span>
            </Button>

            {hasPdfFile ? (
              <Button
                href={activePdfUrl}
                download={activeFileName}
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
              >
                <DownloadIcon />
                <span>{downloadLabel}</span>
              </Button>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleMissingDownload}
                className="w-full sm:w-auto"
              >
                <DownloadIcon />
                <span>{downloadLabel}</span>
              </Button>
            )}
          </div>
        </div>

        {/* Expandable PDF Preview Panel */}
        {showPreview && hasPdfFile && (
          <div
            id="resume-preview-panel"
            className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#1b1a23] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#23222e] px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#f8d49a]" />
                <span className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#dedde9]">
                  {activeFileName}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/10 bg-[#2a2936] px-3 py-1 text-xs font-medium text-[#f5f5f8] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
                >
                  Open in New Tab
                </a>
                <a
                  href={activePdfUrl}
                  download={activeFileName}
                  className="rounded-full border border-white/10 bg-[#2a2936] px-3 py-1 text-xs font-medium text-[#f5f5f8] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#2a2936] text-[#b4b3c0] transition-colors hover:border-white/25 hover:text-white"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <iframe
              src={activePdfUrl}
              title={`${profile.name} Resume PDF`}
              className="h-[460px] w-full bg-white sm:h-[620px] lg:h-[720px]"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
