import { z } from "zod";

import type { EnquiryType } from "@/types";

export const enquiryTypes: { value: EnquiryType; label: string }[] = [
  { value: "family-services", label: "Family enquiry: learning about services" },
  { value: "service-availability", label: "Service availability in my area" },
  { value: "careers", label: "Careers enquiry" },
  { value: "partnerships", label: "Professional or school partnership" },
  { value: "other", label: "Something else" },
];

const enquiryValues = enquiryTypes.map((type) => type.value) as [EnquiryType, ...EnquiryType[]];

/**
 * General-enquiry schema. It intentionally has NO fields for diagnoses,
 * medical history, insurance numbers or documents: this form must never be
 * used to collect protected health information.
 */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().min(1, "Please enter your email address.").pipe(
    z.email("Please enter a valid email address, like name@example.com."),
  ),
  phone: z
    .string()
    .trim()
    .max(25, "Please enter a shorter phone number.")
    .refine((value) => value === "" || /^[+()\d\s.-]{7,}$/.test(value), {
      message: "Please enter a valid phone number, or leave this field blank.",
    }),
  // Input is a plain string (the select starts empty); output is a valid EnquiryType.
  enquiryType: z.string().pipe(z.enum(enquiryValues, { error: "Please choose the type of enquiry." })),
  message: z
    .string()
    .trim()
    .min(10, "Please add a short message (at least 10 characters).")
    .max(1000, "Please keep your message under 1,000 characters."),
  acknowledgement: z.boolean().refine((checked) => checked, {
    message: "Please confirm you have not included any medical or health information.",
  }),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;

export type SubmissionResult = { status: "demo" };

/**
 * DEMO MODE — NOTHING IS SENT OR STORED.
 *
 * There is deliberately no backend here. Before going live, replace this with
 * an approved integration (for example a Server Action or Route Handler that
 * forwards to a vetted email/CRM provider), and review privacy, consent,
 * spam protection and data-retention requirements first. Do not route this
 * form into any system that is not approved for the data it may receive.
 */
export async function submitEnquiry(values: ContactFormValues): Promise<SubmissionResult> {
  void values; // intentionally unused in demo mode
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { status: "demo" };
}

/** Maps URL hashes (e.g. /contact#careers) to a pre-selected enquiry type. */
export const hashToEnquiryType: Record<string, EnquiryType> = {
  families: "family-services",
  availability: "service-availability",
  careers: "careers",
};
