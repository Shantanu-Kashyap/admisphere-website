"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { courses } from "@/lib/data/courses";
import { budgets, examStatuses, indianStates, qualifications } from "@/lib/data/content";
import { registrationSchema } from "@/lib/validation";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton } from "./fields";
import { submitLead } from "./submitLead";
import { useTurnstile } from "./Turnstile";

export function RegistrationForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const turnstile = useTurnstile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: { name: "", phone: "", email: "", city: "", state: "", qualification: "", course: "", location: "", budget: "", examStatus: "", message: "" },
  });

  if (done)
    return (
      <FormSuccess
        title="You're registered! 🎉"
        text="Thank you for sharing your goals. Our counsellor will review your profile and contact you with suitable university options."
        onReset={() => {
          reset();
          setDone(false);
        }}
        resetLabel="Register another student"
      />
    );

  const onSubmit = handleSubmit(async (data, e) => {
    const form = e?.target as HTMLFormElement | undefined;
    setError(null);
    const res = await submitLead("registration", data, { form, token: turnstile.token });
    turnstile.reset();
    if (res.ok) {
      setDone(true);
      form?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else setError(res.error);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-7">
      <Honeypot />
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-xs font-bold tracking-[0.16em] text-sea-700 uppercase">1 · Your details</legend>
        <Field label="Full Name" required error={errors.name}>
          <input className="field" placeholder="Student's full name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Mobile Number" required error={errors.phone}>
          <input className="field" placeholder="10-digit mobile number" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <input className="field" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Current City" required error={errors.city}>
          <input className="field" placeholder="e.g. Patna" autoComplete="address-level2" aria-invalid={!!errors.city} {...register("city")} />
        </Field>
        <Field label="State" required error={errors.state} className="sm:col-span-2">
          <Select options={indianStates} placeholder="Select state" aria-invalid={!!errors.state} {...register("state")} />
        </Field>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-xs font-bold tracking-[0.16em] text-sea-700 uppercase">2 · Your educational goals</legend>
        <Field label="Highest Qualification" required error={errors.qualification}>
          <Select options={qualifications} placeholder="Select qualification" aria-invalid={!!errors.qualification} {...register("qualification")} />
        </Field>
        <Field label="Preferred Course" required error={errors.course}>
          <input className="field" list="reg-courses" placeholder="e.g. B.Tech CSE, MBA, BBA" aria-invalid={!!errors.course} {...register("course")} />
          <datalist id="reg-courses">
            {courses.map((c) => (
              <option key={c.slug} value={c.name} />
            ))}
          </datalist>
        </Field>
        <Field label="Preferred Study Location" error={errors.location}>
          <input className="field" placeholder="e.g. Delhi-NCR, Bengaluru, Anywhere" {...register("location")} />
        </Field>
        <Field label="Approximate Education Budget" error={errors.budget}>
          <Select options={budgets} placeholder="Select budget" {...register("budget")} />
        </Field>
        <Field label="Entrance Examination Status" error={errors.examStatus} className="sm:col-span-2">
          <Select options={examStatuses} placeholder="Select status" {...register("examStatus")} />
        </Field>
        <Field label="Message / Query" error={errors.message} className="sm:col-span-2">
          <textarea className="field min-h-28 resize-y" placeholder="Tell us about your goals, scores or any questions (optional)" {...register("message")} />
        </Field>
      </fieldset>

      {turnstile.widget}
      <FormError message={error} />
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted">We&apos;ll only use your details to guide you. Admission decisions rest with the institutions.</p>
        <SubmitButton pending={isSubmitting}>Find My University</SubmitButton>
      </div>
    </form>
  );
}
