"use client";

import { Check, Loader2, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { updateLead } from "@/lib/admin/actions";
import { leadStatusMeta } from "./ui";

export function StatusSelect({ id, value }: { id: string; value: string }) {
  const [status, setStatus] = useState(value);
  const [pending, start] = useTransition();
  return (
    <span className="inline-flex items-center gap-1.5">
      <select
        aria-label="Lead status"
        value={status}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value;
          setStatus(next);
          start(() => updateLead(id, { status: next }));
        }}
        className="field h-8 w-auto rounded-lg py-0 pr-8 pl-2.5 text-xs font-semibold"
      >
        {Object.entries(leadStatusMeta).map(([k, m]) => (
          <option key={k} value={k}>
            {m.label}
          </option>
        ))}
      </select>
      {pending && <Loader2 className="size-3.5 animate-spin text-muted" />}
    </span>
  );
}

export function NotesEditor({ id, value }: { id: string; value: string }) {
  const [notes, setNotes] = useState(value);
  const [saved, setSaved] = useState(true);
  const [pending, start] = useTransition();
  return (
    <div>
      <textarea
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
          setSaved(false);
        }}
        placeholder="Call notes, follow-up date, colleges suggested…"
        className="field min-h-32 resize-y"
      />
      <div className="mt-2 flex items-center justify-end gap-3">
        {saved && !pending && notes !== "" && (
          <span className="flex items-center gap-1 text-xs text-emerald-700">
            <Check className="size-3.5" /> Saved
          </span>
        )}
        <button
          type="button"
          disabled={saved || pending}
          onClick={() => start(async () => {
            await updateLead(id, { notes });
            setSaved(true);
          })}
          className="inline-flex h-9 items-center gap-2 rounded-full bg-navy-800 px-4 text-sm font-semibold text-white disabled:opacity-50"
        >
          {pending && <Loader2 className="size-4 animate-spin" />} Save notes
        </button>
      </div>
    </div>
  );
}

// Deleting is permanent (the CV goes too), so it always asks first.
export function DeleteLeadButton({ action }: { action: () => Promise<void> }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => confirm("Delete this lead permanently? This cannot be undone.") && start(() => action())}
      className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-rose-200 px-4 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
    >
      {pending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />} Delete
    </button>
  );
}
