"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { indianStates, partnershipOptions } from "@/lib/data/content";
import { partnerSchema } from "@/lib/validation";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton } from "./fields";
import { submitLead } from "./submitLead";
import { useTurnstile } from "./Turnstile";

const institutionTypes = ["University", "College", "Business School", "School", "Coaching / Training Institute", "Other"];

export function PartnerForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const turnstile = useTurnstile();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(partnerSchema),
    defaultValues: { institution: "", name: "", designation: "", email: "", phone: "", city: "", state: "", institutionType: "", interests: [], message: "" },
  });

  if (done)
    return (
      <FormSuccess
        title="Thank you for reaching out!"
        text="Our partnerships team will get in touch with you within 1–2 working days to take the conversation forward."
      />
    );

  const onSubmit = handleSubmit(async (data, e) => {
    const form = e?.target as HTMLFormElement | undefined;
    setError(null);
    const res = await submitLead("partner", data, { form, token: turnstile.token });
    turnstile.reset();
    if (res.ok) setDone(true);
    else setError(res.error);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Institution Name" required error={errors.institution} className="sm:col-span-2">
          <input className="field" placeholder="University / college name" aria-invalid={!!errors.institution} {...register("institution")} />
        </Field>
        <Field label="Contact Person" required error={errors.name}>
          <input className="field" placeholder="Full name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Designation" error={errors.designation}>
          <input className="field" placeholder="e.g. Admissions Head" {...register("designation")} />
        </Field>
        <Field label="Official Email" required error={errors.email}>
          <input className="field" type="email" placeholder="name@institution.edu" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Mobile Number" required error={errors.phone}>
          <input className="field" inputMode="tel" placeholder="10-digit mobile number" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="City" required error={errors.city}>
          <input className="field" placeholder="City" aria-invalid={!!errors.city} {...register("city")} />
        </Field>
        <Field label="State" required error={errors.state}>
          <Select options={indianStates} placeholder="Select state" aria-invalid={!!errors.state} {...register("state")} />
        </Field>
        <Field label="Institution Type" required error={errors.institutionType} className="sm:col-span-2">
          <Select options={institutionTypes} placeholder="Select type" aria-invalid={!!errors.institutionType} {...register("institutionType")} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2.5 text-[0.82rem] font-semibold text-navy-900">Interested in</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {partnershipOptions.map((p) => (
            <label
              key={p.title}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-sm text-navy-800 transition has-checked:border-sea-400 has-checked:bg-sea-50"
            >
              <input type="checkbox" value={p.title} className="size-4 accent-sea-600" {...register("interests")} />
              {p.title}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Message" error={errors.message}>
        <textarea className="field min-h-24 resize-y" placeholder="Tell us about your programmes and goals (optional)" {...register("message")} />
      </Field>

      {turnstile.widget}
      <FormError message={error} />
      <div className="flex justify-end">
        <SubmitButton pending={isSubmitting}>Send Partnership Request</SubmitButton>
      </div>
    </form>
  );
}
