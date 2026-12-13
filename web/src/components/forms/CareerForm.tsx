"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, UploadCloud, X } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import { useForm } from "react-hook-form";
import { jobCategories } from "@/lib/data/jobs";
import { qualifications } from "@/lib/data/content";
import { CV_MAX_BYTES, careerSchema, isAllowedCv } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton } from "./fields";
import { submitLead } from "./submitLead";
import { useTurnstile } from "./Turnstile";

const experienceOptions = ["Fresher / Student", "Less than 1 year", "1 – 2 years", "2 – 5 years", "5+ years"];

export function CareerForm({
  jobTitles,
  role,
  kind,
  onDone,
}: {
  jobTitles: string[];
  role?: string;
  kind?: "Job" | "Internship";
  onDone?: () => void;
}) {
  const roleOptions = [...jobTitles, ...jobCategories.map((c) => `Any role — ${c.name}`)];
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const turnstile = useTurnstile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(careerSchema),
    defaultValues: { name: "", phone: "", email: "", role: role ?? "", kind: kind ?? "", qualification: "", experience: "", city: "Patna", portfolio: "", message: "" },
  });

  const pick = (f?: File | null) => {
    if (!f) return;
    if (!isAllowedCv(f)) return setFileError("Please upload a PDF or Word (.doc/.docx) file.");
    if (f.size > CV_MAX_BYTES) return setFileError("File is larger than 5 MB.");
    setFileError(null);
    setFile(f);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    pick(e.dataTransfer.files?.[0]);
  };

  if (done)
    return (
      <FormSuccess
        title="Application received!"
        text="Thanks for sharing your CV. If your profile matches an opening, our team or the employer will contact you. Selection is subject to the employer's process."
        onReset={
          onDone
            ? undefined
            : () => {
                reset();
                setFile(null);
                setDone(false);
              }
        }
        resetLabel="Submit another application"
      />
    );

  const onSubmit = handleSubmit(async (data, e) => {
    const form = e?.target as HTMLFormElement | undefined;
    if (!file) return setFileError("Please attach your CV.");
    setError(null);
    const res = await submitLead("career", data, { form, file, token: turnstile.token });
    turnstile.reset();
    if (res.ok) setDone(true);
    else setError(res.error);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input className="field" placeholder="Your full name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Mobile Number" required error={errors.phone}>
          <input className="field" inputMode="tel" placeholder="10-digit mobile number" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <input className="field" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Current City" required error={errors.city}>
          <input className="field" placeholder="City" aria-invalid={!!errors.city} {...register("city")} />
        </Field>
        <Field label="Role / Category" required error={errors.role} className="sm:col-span-2">
          <Select options={roleOptions} placeholder="Select a role or category" aria-invalid={!!errors.role} {...register("role")} />
        </Field>
        <Field label="Looking for" required error={errors.kind}>
          <Select options={["Job", "Internship", "Either"]} placeholder="Job or internship" aria-invalid={!!errors.kind} {...register("kind")} />
        </Field>
        <Field label="Experience" required error={errors.experience}>
          <Select options={experienceOptions} placeholder="Select experience" aria-invalid={!!errors.experience} {...register("experience")} />
        </Field>
        <Field label="Highest Qualification" required error={errors.qualification}>
          <Select options={qualifications} placeholder="Select qualification" aria-invalid={!!errors.qualification} {...register("qualification")} />
        </Field>
        <Field label="LinkedIn / Portfolio" error={errors.portfolio}>
          <input className="field" type="url" placeholder="https:// (optional)" aria-invalid={!!errors.portfolio} {...register("portfolio")} />
        </Field>
      </div>

      <div>
        <p className="mb-1.5 text-[0.82rem] font-semibold text-navy-900">
          Upload CV <span className="text-rose-500">*</span>
        </p>
        {file ? (
          <div className="flex items-center gap-3 rounded-2xl border border-sea-200 bg-sea-50 p-4">
            <span className="grid size-11 place-items-center rounded-xl bg-white text-sea-700">
              <FileText className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-navy-900">{file.name}</p>
              <p className="text-xs text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button type="button" onClick={() => setFile(null)} className="grid size-9 place-items-center rounded-full text-navy-600 hover:bg-white" aria-label="Remove file">
              <X className="size-4.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            className={cn(
              "flex w-full flex-col items-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition",
              drag ? "border-sea-500 bg-sea-50" : fileError ? "border-rose-300 bg-rose-50/50" : "border-navy-200 bg-canvas hover:border-navy-300 hover:bg-white",
            )}
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-white text-navy-700 shadow-card">
              <UploadCloud className="size-6" />
            </span>
            <span className="mt-3 font-semibold text-navy-900">
              Drag & drop your CV, or <span className="text-sea-700 underline">browse</span>
            </span>
            <span className="mt-1 text-xs text-muted">PDF, DOC or DOCX · up to 5 MB</span>
          </button>
        )}
        <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        {fileError && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
            {fileError}
          </p>
        )}
      </div>

      <Field label="Cover note" error={errors.message}>
        <textarea className="field min-h-24 resize-y" placeholder="A few lines about you and what you're looking for (optional)" {...register("message")} />
      </Field>

      {turnstile.widget}
      <FormError message={error} />
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted">Selection is subject to the employer&apos;s process. No job or placement guarantee.</p>
        <SubmitButton pending={isSubmitting}>Submit Application</SubmitButton>
      </div>
    </form>
  );
}
