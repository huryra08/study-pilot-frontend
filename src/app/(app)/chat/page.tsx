"use client";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useChatSession, useChatSessions, useDeleteChatSession, useSendChat, useSubjects } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { cn } from "@/lib/utils";
import type { ChatMessage, ChatSource } from "@/types";
import { Bot, FileText, MessageSquarePlus, Send, Trash2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function Sources({ sources }: { sources: ChatSource[] }) {
  if (!sources?.length) return null;
  return (
    <details className="mt-2 text-xs text-muted-foreground">
      <summary className="cursor-pointer select-none">Sources ({sources.length})</summary>
      <ul className="mt-2 space-y-2">
        {sources.map((s, i) => (
          <li key={`${s.noteId}-${s.chunkIndex}`} className="rounded-lg border bg-background p-2">
            <Link href={`/notes/${s.noteId}`} className="flex items-center gap-1 font-medium text-foreground hover:underline"><FileText className="size-3" /> [{i + 1}] {s.noteTitle ?? "Note"}</Link>
            <p className="mt-1 line-clamp-2">{s.preview}…</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

function ChatView() {
  const params = useSearchParams();
  const noteId = params.get("noteId") ?? undefined;
  const [sessionId, setSessionId] = useState<string | undefined>();
  const [subjectId, setSubjectId] = useState("");
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const sessions = useChatSessions();
  const session = useChatSession(sessionId);
  const send = useSendChat();
  const del = useDeleteChatSession();
  const messages: ChatMessage[] = session.data?.data.messages ?? [];

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length, pending]);

  const submit = () => {
    const message = input.trim();
    if (message.length < 2 || send.isPending) return;
    setPending(message);
    setInput("");
    send.mutate(
      { message, sessionId, ...(sessionId ? {} : noteId ? { noteId } : subjectId ? { subjectId } : {}) },
      {
        onSuccess: (r) => setSessionId(r.data.sessionId),
        onError: (e) => { setInput(message); toast.add({ title: "Could not get an answer", description: getErrorMessage(e), type: "error" }); },
        onSettled: () => setPending(null),
      },
    );
  };

  return (
    <>
      <PageHeader title="Chat with your notes" description="Answers come from your own notes, with sources you can check." />
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-3">
          <Button className="w-full" variant="outline" onClick={() => { setSessionId(undefined); setPending(null); }}><MessageSquarePlus /> New chat</Button>
          <div className="max-h-[50vh] space-y-1 overflow-y-auto">
            {sessions.isPending ? <Skeleton className="h-20 rounded-xl" /> : sessions.data?.data.length ? sessions.data.data.map((s) => (
              <div key={s.id} className={cn("group flex items-center rounded-lg", s.id === sessionId && "bg-primary/10")}>
                <button type="button" onClick={() => setSessionId(s.id)} className="min-w-0 flex-1 truncate px-3 py-2 text-left text-sm hover:text-primary">{s.title}</button>
                <Button variant="ghost" size="icon-sm" aria-label={`Delete chat ${s.title}`} onClick={() => setToDelete(s.id)}><Trash2 /></Button>
              </div>
            )) : <p className="px-1 text-sm text-muted-foreground">No chats yet.</p>}
          </div>
        </aside>

        <section className="flex h-[70vh] flex-col rounded-2xl border bg-card">
          {!sessionId && !noteId && (
            <div className="flex items-center gap-2 border-b p-3 text-sm">
              <span className="text-muted-foreground">Search in:</span>
              <NativeSelect className="h-9 w-56" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} aria-label="Chat scope">
                <option value="">All my notes</option>
                {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </NativeSelect>
            </div>
          )}
          {noteId && !sessionId && <p className="border-b p-3 text-sm text-muted-foreground">Chatting about one note. <Link href="/chat" className="text-primary underline">Use all notes instead</Link></p>}

          <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
            {!messages.length && !pending && (
              <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                <Bot className="mb-3 size-10" />
                <p className="font-medium text-foreground">Ask anything about your notes</p>
                <p className="mt-1 max-w-sm text-sm">For example: “Explain the main causes covered in my history notes.” The first question can take a few seconds while your notes are indexed.</p>
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id} className={cn("flex", m.role === "USER" && "justify-end")}>
                <div className={cn("max-w-[85%] rounded-2xl px-4 py-2.5 text-sm", m.role === "USER" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  {m.role === "ASSISTANT" && <Sources sources={m.sources ?? []} />}
                </div>
              </div>
            ))}
            {pending && (
              <>
                <div className="flex justify-end"><div className="max-w-[85%] rounded-2xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">{pending}</div></div>
                <div className="flex"><div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-2.5 text-sm text-muted-foreground"><Spinner /> Reading your notes…</div></div>
              </>
            )}
            <div ref={bottom} />
          </div>

          <form className="flex items-end gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
              placeholder="Ask a question…  (Enter to send, Shift+Enter for a new line)"
              rows={1}
              maxLength={1000}
              aria-label="Your question"
              className="max-h-32 min-h-10"
            />
            <Button type="submit" size="icon-lg" disabled={send.isPending || input.trim().length < 2} aria-label="Send"><Send /></Button>
          </form>
        </section>
      </div>

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this chat?"
        description="The conversation is removed permanently."
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete, { onSuccess: () => { if (toDelete === sessionId) setSessionId(undefined); setToDelete(null); }, onError: (e) => toast.add({ title: "Could not delete", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}

export default function ChatPage() {
  return <Suspense><ChatView /></Suspense>;
}
