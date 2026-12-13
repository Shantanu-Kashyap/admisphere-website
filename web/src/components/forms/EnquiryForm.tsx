"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { courses } from "@/lib/data/courses";
import { indianStates, programLevels } from "@/lib/data/content";
import { enquirySchema } from "@/lib/validation";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton } from "./fields";
import { submitLead } from "./submitLead";
import { useTurnstile } from "./Turnstile";

export function EnquiryForm({
  university,
  course,
  compact,
  onDone,
}: {
  university?: string;
  course?: string;
  compact?: boolean;
  onDone?: () => void;
}) {
  const listId = useId();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const turnstile = useTurnstile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", phone: "", email: "", state: "", city: "", level: "", course: course ?? "", message: "", university: university ?? "" },
  });

  if (done) {
    return (
      <FormSuccess
        text={
          university
            ? `Our counsellor will call you shortly about ${university}. For a faster response, message us on WhatsApp.`
            : undefined
        }
        onReset={
          onDone
            ? undefined
            : () => {
                reset();
                setDone(false);
              }
        }
      />
    );
  }

  const onSubmit = handleSubmit(async (data, e) => {
    const form = e?.target as HTMLFormElement | undefined;
    setError(null);
    const res = await submitLead("enquiry", data, { form, token: turnstile.token });
    turnstile.reset();
    if (res.ok) setDone(true);
    else setError(res.error);
  });

  const grid = compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2";

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className={grid}>
        <Field label="Full Name" required error={errors.name}>
          <input className="field" placeholder="Enter your full name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Mobile Number" required error={errors.phone}>
          <input className="field" placeholder="10-digit mobile number" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Email Address" error={errors.email} className={compact ? "" : "sm:col-span-2"}>
          <input className="field" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
      </div>

      <div>
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-sea-700 uppercase">Location</p>
        <div className={grid}>
          <Field label="State" required error={errors.state}>
            <Select options={indianStates} placeholder="Select state" aria-invalid={!!errors.state} {...register("state")} />
          </Field>
          <Field label="City" required error={errors.city}>
            <input className="field" placeholder="e.g. Patna" autoComplete="address-level2" aria-invalid={!!errors.city} {...register("city")} />
          </Field>
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-sea-700 uppercase">Academic interest</p>
        <div className={grid}>
          <Field label="Programme Level" required error={errors.level}>
            <Select options={programLevels} placeholder="Select level" aria-invalid={!!errors.level} {...register("level")} />
          </Field>
          <Field label="Interested Course" required error={errors.course}>
            <input className="field" list={listId} placeholder="e.g. B.Tech CSE, MBA" aria-invalid={!!errors.course} {...register("course")} />
            <datalist id={listId}>
              {courses.map((c) => (
                <option key={c.slug} value={c.name} />
              ))}
            </datalist>
          </Field>
        </div>
      </div>

      <Field label="Message / Query" error={errors.message}>
        <textarea className="field min-h-24 resize-y" placeholder="Anything you'd like us to know (optional)" {...register("message")} />
      </Field>

      {turnstile.widget}
      <FormError message={error} />
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted">By submitting, you agree to be contacted by Admisphere by call, SMS, email or WhatsApp.</p>
        <SubmitButton pending={isSubmitting}>Submit Enquiry</SubmitButton>
      </div>
    </form>
  );
}
