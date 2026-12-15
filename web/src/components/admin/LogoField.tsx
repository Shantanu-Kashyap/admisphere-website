"use client";

import Image from "next/image";
import { ImagePlus, Trash2, Undo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MAX = 2 * 1024 * 1024;
const TYPES = ["image/png", "image/jpeg", "image/webp"];

/** Logo picker with preview. Submits `logo` (file) and `remove_logo` with the surrounding form. */
export function LogoField({ current }: { current?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>();
  const [removed, setRemoved] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  const clear = () => {
    if (input.current) input.current.value = "";
    setPreview(undefined);
  };
  const pick = (file?: File) => {
    setError(undefined);
    if (!file) return setPreview(undefined);
    const problem = !TYPES.includes(file.type) ? "Use a PNG, JPG or WebP image." : file.size > MAX ? "Logo must be 2 MB or smaller." : undefined;
    if (problem) {
      clear();
      return setError(problem);
    }
    setRemoved(false);
    setPreview(URL.createObjectURL(file));
  };

  const shown = preview ?? (removed ? undefined : current);
  const button = "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-semibold";

  return (
    <div className="sm:col-span-2">
      <p className="mb-1.5 text-sm font-semibold text-navy-900">Logo</p>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line p-4">
        <div className="relative grid h-20 w-44 place-items-center overflow-hidden rounded-xl bg-white text-xs text-muted ring-1 ring-line">
          {shown ? <Image src={shown} alt="Logo preview" fill unoptimized className="object-contain p-2" /> : "No logo: initials shown"}
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => input.current?.click()} className={`${button} border-navy-200 text-navy-800 hover:bg-navy-50`}>
              <ImagePlus className="size-4" /> {shown ? "Replace logo" : "Upload logo"}
            </button>
            {preview ? (
              <button type="button" onClick={clear} className={`${button} border-line text-navy-700 hover:bg-canvas`}>
                <Undo2 className="size-4" /> Undo
              </button>
            ) : (
              current && (
                <button type="button" onClick={() => setRemoved((r) => !r)} className={`${button} ${removed ? "border-line text-navy-700" : "border-rose-200 text-rose-700 hover:bg-rose-50"}`}>
                  {removed ? <Undo2 className="size-4" /> : <Trash2 className="size-4" />} {removed ? "Keep logo" : "Remove"}
                </button>
              )
            )}
          </div>
          <p className="text-xs text-muted">PNG, JPG or WebP, up to 2 MB. A wide logo on a white background looks best. Press Save to apply.</p>
          {error && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {error}
            </p>
          )}
        </div>
        <input ref={input} type="file" name="logo" accept="image/png,image/jpeg,image/webp" aria-label="Logo file" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        {removed && !preview && <input type="hidden" name="remove_logo" value="on" />}
      </div>
    </div>
  );
}
