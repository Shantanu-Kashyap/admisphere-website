"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema } from "@/lib/validation";
import { Field, FormError, FormSuccess, Honeypot, Select, SubmitButton } from "./fields";
import { submitLead } from "./submitLead";
import { useTurnstile } from "./Turnstile";

const topics = ["Admission guidance", "Course / university query", "Jobs & internships", "Partnership", "Feedback", "Other"];

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const turnstile = useTurnstile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "" },
  });

  if (done)
    return (
      <FormSuccess
        title="Message sent!"
        text="Thanks for writing to us. We usually respond within one working day."
        onReset={() => {
          reset();
          setDone(false);
        }}
        resetLabel="Send another message"
      />
    );

  const onSubmit = handleSubmit(async (data, e) => {
    const form = e?.target as HTMLFormElement | undefined;
    setError(null);
    const res = await submitLead("contact", data, { form, token: turnstile.token });
    turnstile.reset();
    if (res.ok) setDone(true);
    else setError(res.error);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-4">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input className="field" placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Mobile Number" required error={errors.phone}>
          <input className="field" inputMode="tel" placeholder="10-digit mobile number" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Email Address" error={errors.email}>
          <input className="field" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Topic" required error={errors.subject}>
          <Select options={topics} placeholder="Select a topic" aria-invalid={!!errors.subject} {...register("subject")} />
        </Field>
      </div>
      <Field label="Message" required error={errors.message}>
        <textarea className="field min-h-32 resize-y" placeholder="How can we help you?" aria-invalid={!!errors.message} {...register("message")} />
      </Field>
      {turnstile.widget}
      <FormError message={error} />
      <div className="flex justify-end">
        <SubmitButton pending={isSubmitting}>Send Message</SubmitButton>
      </div>
    </form>
  );
}
