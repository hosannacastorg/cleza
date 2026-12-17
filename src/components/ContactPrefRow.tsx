"use client";

import { useState, type ReactNode } from "react";

/** Ligne « Contact préféré »: le menu n'apparaît qu'après un clic sur « Modifier ». */
export function ContactPrefRow({ label, editLabel, children }: { label: ReactNode; editLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  if (open) return <>{children}</>;
  return (
    <span>
      {label}
      {" · "}
      <button type="button" onClick={() => setOpen(true)} className="font-semibold text-brand-700 hover:underline">
        {editLabel}
      </button>
    </span>
  );
}
