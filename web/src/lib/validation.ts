import { z } from "zod";

// Shared by the browser forms and the /api/leads handler, so both enforce the same rules.

const name = z.string().trim().min(2, "Please enter your full name").max(80);
const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"));
const email = z.string().trim().max(120).pipe(z.email("Enter a valid email address"));
const optionalEmail = z.union([z.literal(""), email]).optional();
const required = (label: string) => z.string().trim().min(1, `Please select ${label}`);
const optionalText = (max = 120) => z.string().trim().max(max).optional();
const message = z.string().trim().max(1500, "Please keep it under 1500 characters").optional();

export const enquirySchema = z.object({
  name,
  phone,
  email: optionalEmail,
  state: required("your state"),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  level: required("a programme level"),
  course: z.string().trim().min(2, "Tell us the course you're interested in").max(80),
  message,
  university: optionalText(),
});

export const registrationSchema = z.object({
  name,
  phone,
  email,
  city: z.string().trim().min(2, "Please enter your city").max(60),
  state: required("your state"),
  qualification: required("your highest qualification"),
  course: z.string().trim().min(2, "Tell us your preferred course").max(80),
  location: optionalText(80),
  budget: optionalText(40),
  examStatus: optionalText(60),
  message,
});

export const partnerSchema = z.object({
  institution: z.string().trim().min(2, "Enter the institution name").max(120),
  name,
  designation: optionalText(80),
  email,
  phone,
  city: z.string().trim().min(2, "Enter the city").max(60),
  state: required("the state"),
  institutionType: required("the institution type"),
  interests: z.array(z.string()).optional(),
  message,
});

export const contactSchema = z.object({
  name,
  phone,
  email: optionalEmail,
  subject: required("a topic"),
  message: z.string().trim().min(5, "Please write a short message").max(1500),
});

export const careerSchema = z.object({
  name,
  phone,
  email,
  role: required("a role or category"),
  kind: required("job or internship"),
  qualification: required("your qualification"),
  experience: required("your experience"),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  portfolio: z.union([z.literal(""), z.url("Enter a valid link (https://…)")]).optional(),
  message,
});

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// Some browsers report an empty MIME type for .doc files, so fall back to the extension.
export const isAllowedCv = (file: { name: string; type: string }) =>
  CV_TYPES.includes(file.type) || (!file.type && /\.(pdf|docx?)$/i.test(file.name));

export const leadSchemas = {
  enquiry: enquirySchema,
  registration: registrationSchema,
  partner: partnerSchema,
  contact: contactSchema,
  career: careerSchema,
} as const;

export type LeadType = keyof typeof leadSchemas;
export type EnquiryInput = z.input<typeof enquirySchema>;
export type RegistrationInput = z.input<typeof registrationSchema>;
export type PartnerInput = z.input<typeof partnerSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type CareerInput = z.input<typeof careerSchema>;
