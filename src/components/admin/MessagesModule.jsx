import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  CheckCheck,
  Inbox,
  Mail,
  MailOpen,
  Search,
  Trash2,
} from "lucide-react";
import { adminApi } from "../../lib/api";
import { cn } from "../../lib/cn";
import ConfirmDialog from "./ConfirmDialog";
import { useToast } from "./toastContext";

const STATUS_TABS = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "read", label: "Read" },
  { id: "archived", label: "Archived" },
];

export default function MessagesModule() {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: () => adminApi.listMessages(),
  });

  const messages = useMemo(() => data?.messages || [], [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((msg) => {
      if (statusFilter !== "all" && msg.status !== statusFilter) return false;
      if (q) {
        const hay = `${msg.name} ${msg.email} ${msg.subject} ${msg.message}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [messages, statusFilter, search]);

  const selectedMessage =
    filtered.find((m) => m.id === selectedId) || filtered[0] || null;

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });
    queryClient.invalidateQueries({ queryKey: ["admin", "overview"] });
  };

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => adminApi.updateMessageStatus(id, status),
    onSuccess: () => {
      invalidateAll();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.deleteMessage(id),
    onSuccess: () => {
      invalidateAll();
      toast.success("Message deleted.");
      setDeleteTarget(null);
      setSelectedId(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSelectMessage = (msg) => {
    setSelectedId(msg.id);
    if (msg.status === "unread") {
      statusMutation.mutate({ id: msg.id, status: "read" });
    }
  };

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
            Contact Messages
          </h2>
          <p className="mt-0.5 text-sm text-[#a8a7b5]">
            Review incoming portfolio inquiries ({unreadCount} unread).
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#201f29]/90 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors",
                statusFilter === tab.id
                  ? "border-[#f8d49a] bg-[#f8d49a] text-[#17161e]"
                  : "border-white/10 bg-[#14131a] text-[#b4b3c0] hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8999]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sender, subject..."
            className="w-full rounded-xl border border-white/10 bg-[#14131a] py-2 pl-10 pr-4 text-sm text-[#f5f5f8]"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/70" />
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
        <div className="rounded-2xl border border-white/10 bg-[#201f29]/80 p-12 text-center">
          <Inbox className="mx-auto h-8 w-8 text-[#8a8999]" />
          <p className="mt-3 text-base font-bold text-[#f5f5f8]">
            No messages found
          </p>
          <p className="mt-1 text-sm text-[#8a8999]">
            Incoming submissions from your public contact form will appear
            here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-2 lg:col-span-5">
            {filtered.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={cn(
                    "w-full cursor-pointer rounded-2xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-[#f8d49a]/45 bg-[#242330]"
                      : "border-white/10 bg-[#201f29]/90 hover:border-white/20"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-[#f5f5f8]">
                      {msg.status === "unread" ? (
                        <Mail className="h-3.5 w-3.5 text-[#f8d49a]" />
                      ) : (
                        <MailOpen className="h-3.5 w-3.5 text-[#8a8999]" />
                      )}
                      <span className="truncate">{msg.name}</span>
                    </span>
                    <span className="shrink-0 text-[11px] text-[#8a8999]">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-[#d9a49c]">
                    {msg.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#a8a7b5]">
                    {msg.message}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-7">
            {selectedMessage && (
              <div className="rounded-2xl border border-white/10 bg-[#201f29]/95 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="inline-block rounded-full border border-white/10 bg-[#14131a] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f8d49a]">
                      {selectedMessage.status}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold text-[#f5f5f8]">
                      {selectedMessage.subject}
                    </h3>
                    <p className="mt-1 text-xs text-[#b4b3c0]">
                      From{" "}
                      <span className="font-semibold text-[#f5f5f8]">
                        {selectedMessage.name}
                      </span>{" "}
                      &bull;{" "}
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-[#f8d49a] hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        statusMutation.mutate({
                          id: selectedMessage.id,
                          status:
                            selectedMessage.status === "read"
                              ? "unread"
                              : "read",
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#14131a] px-3 py-1.5 text-xs font-semibold text-[#d4d3e0] hover:text-[#f8d49a]"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      <span>
                        {selectedMessage.status === "read"
                          ? "Mark Unread"
                          : "Mark Read"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        statusMutation.mutate({
                          id: selectedMessage.id,
                          status:
                            selectedMessage.status === "archived"
                              ? "read"
                              : "archived",
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#14131a] px-3 py-1.5 text-xs font-semibold text-[#d4d3e0] hover:text-[#f8d49a]"
                    >
                      <Archive className="h-3.5 w-3.5" />
                      <span>
                        {selectedMessage.status === "archived"
                          ? "Unarchive"
                          : "Archive"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selectedMessage)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#e06c5a]/30 bg-[#e06c5a]/10 px-3 py-1.5 text-xs font-semibold text-[#ea8a7b]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#dedde9]">
                  {selectedMessage.message}
                </div>

                <p className="mt-6 border-t border-white/8 pt-3 text-[11px] text-[#8a8999]">
                  Received: {new Date(selectedMessage.createdAt).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this message?"
        description={`Message from ${deleteTarget?.name} will be permanently deleted.`}
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() =>
          deleteTarget && deleteMutation.mutate(deleteTarget.id)
        }
      />
    </div>
  );
}
