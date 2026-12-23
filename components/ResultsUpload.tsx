"use client";
import { useState } from "react";
import { darkField } from "@/components/IntakePillars";

const MAX_FILES = 4;
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_TOTAL = 8 * 1024 * 1024;
const TYPES = ["application/pdf", "image/jpeg", "image/png"];

/** Phone photos are redrawn smaller, which also strips the location stored inside them. */
async function shrink(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.88));
  if (!blob) throw new Error("unreadable");
  return new File([blob], file.name.replace(/\.[^.]*$/, "") + ".jpg", { type: "image/jpeg" });
}

type Props = { files: File[]; onFiles: (f: File[]) => void; typed: string; onTyped: (v: string) => void };

export default function ResultsUpload({ files, onFiles, typed, onTyped }: Props) {
  const [error, setError] = useState("");

  async function add(list: FileList | null) {
    setError("");
    const next = [...files];
    for (const f of Array.from(list || [])) {
      if (next.length >= MAX_FILES) { setError(`You can attach up to ${MAX_FILES} files.`); break; }
      if (!TYPES.includes(f.type)) { setError(`${f.name} is not a PDF, JPG or PNG.`); continue; }
      try {
        const small = await shrink(f);
        if (small.size > MAX_BYTES) { setError(`${f.name} is larger than 4 MB.`); continue; }
        if (next.reduce((n, x) => n + x.size, small.size) > MAX_TOTAL) { setError("Your files come to more than 8 MB in total."); continue; }
        next.push(small);
      } catch {
        setError(`${f.name} could not be opened. Try a PDF or a new photo.`);
      }
    }
    onFiles(next);
  }

  return (
    <section aria-label="Your results" style={{ borderTop: "2px solid var(--go)", paddingTop: 18, display: "grid", gap: 16 }}>
      <h3 className="cg" style={{ fontSize: "1.45rem", fontWeight: 500, color: "var(--iv)", margin: 0 }}>Your results</h3>
      <p style={{ margin: 0, fontSize: ".92rem", color: "rgba(246,241,232,.85)", lineHeight: 1.7 }}>
        Attach blood test results or other reports you already have. PDF, JPG or PNG, up to {MAX_FILES} files. They are encrypted before they are stored, and only the clinic can open them.
      </p>
      <div style={{ position: "relative" }}>
        <input id="results-files" type="file" multiple accept={TYPES.join(",")} onChange={(e) => { void add(e.target.files); e.target.value = ""; }} className="ru-input" />
        <label htmlFor="results-files" className="btn btn-ol-lt ru-button">{files.length ? "Add another file" : "Choose files"}</label>
        <style>{`
          .ru-input { position:absolute; width:1px; height:1px; opacity:0; }
          .ru-button { cursor:pointer; }
          .ru-input:focus-visible + .ru-button { outline:3px solid var(--go2); outline-offset:3px; }
        `}</style>
      </div>
      {error && <p role="alert" style={{ margin: 0, fontSize: ".9rem", color: "#ffb3b3" }}>{error}</p>}
      {files.length > 0 && (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid rgba(246,241,232,.15)", fontSize: ".9rem", color: "var(--iv)" }}>
              <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{f.name} ({Math.max(1, Math.round(f.size / 1024))} KB)</span>
              <button type="button" onClick={() => onFiles(files.filter((_, x) => x !== i))} aria-label={`Remove ${f.name}`} style={{ background: "none", border: 0, color: "var(--go2)", textDecoration: "underline", cursor: "pointer", padding: 8, fontSize: ".88rem" }}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <div>
        <label htmlFor="results-typed" style={{ display: "block", fontSize: ".9rem", fontWeight: 600, color: "rgba(246,241,232,.9)", marginBottom: 7 }}>Or type the results you know, with dates</label>
        <textarea id="results-typed" rows={3} maxLength={4000} value={typed} onChange={(e) => onTyped(e.target.value)} placeholder="For example total cholesterol 5.4, HbA1c 39, March 2026" style={{ ...darkField, resize: "vertical" }} />
      </div>
    </section>
  );
}
