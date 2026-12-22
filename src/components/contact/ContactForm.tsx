"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "framer-motion";
import { CircleAlert, Info, RotateCcw, ShieldAlert } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  enquiryTypes,
  submitEnquiry,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/contact";
import type { EnquiryType } from "@/types";

import styles from "./ContactForm.module.css";
import { FormField } from "./FormField";

type ContactFormProps = {
  /** Enquiry type chosen via an option card or URL hash. */
  presetType?: EnquiryType;
  /** Changes whenever a preset is (re)applied, so repeated clicks still apply. */
  presetKey?: number;
};

const MESSAGE_MAX = 1000;

/** Visual order of fields, used to focus the first invalid one. */
const fieldOrder: (keyof ContactFormInput)[] = [
  "fullName",
  "email",
  "phone",
  "enquiryType",
  "message",
  "acknowledgement",
];

const defaultValues: ContactFormInput = {
  fullName: "",
  email: "",
  phone: "",
  enquiryType: "",
  message: "",
  acknowledgement: false,
};

export function ContactForm({ presetType, presetKey = 0 }: ContactFormProps) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    control,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: "onTouched",
    // Focus is handled in onInvalid so it follows visual order, not error order.
    shouldFocusError: false,
  });

  // Apply a preset enquiry type chosen outside the form.
  useEffect(() => {
    if (presetType) setValue("enquiryType", presetType, { shouldDirty: true });
  }, [presetType, presetKey, setValue]);

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;
  const errorCount = Object.keys(errors).length;

  const onInvalid = (fieldErrors: FieldErrors<ContactFormInput>) => {
    const first = fieldOrder.find((name) => name in fieldErrors);
    if (first) setFocus(first);
  };

  const onSubmit = async (values: ContactFormValues) => {
    await submitEnquiry(values);
    setSubmittedName(values.fullName.split(" ")[0] ?? values.fullName);
    reset(defaultValues);
  };

  return (
    <div className={styles.card}>
      <AnimatePresence mode="wait" initial={false}>
        {submittedName !== null ? (
          <m.div
            key="result"
            className={styles.result}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            // The result mounts after the form's exit animation, so focus it once shown,
            // so keyboard and screen-reader users land on the outcome.
            onAnimationComplete={() => resultHeadingRef.current?.focus()}
          >
            <span className={styles.resultIcon} aria-hidden="true">
              <Info />
            </span>
            <p className={styles.resultEyebrow}>Demo mode</p>
            <h2 ref={resultHeadingRef} tabIndex={-1} className={styles.resultTitle}>
              Thanks, {submittedName}. Your form passed validation, but it was not sent.
            </h2>
            <p>
              This is a demonstration website, so no enquiry has been delivered, emailed or stored,
              and no one will contact you. A real, approved backend must be connected before this
              form can be used.
            </p>
            <Button type="button" variant="secondary" onClick={() => setSubmittedName(null)}>
              <RotateCcw aria-hidden="true" className={styles.inlineIcon} />
              Try the form again
            </Button>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            aria-labelledby={id("title")}
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.formHeader}>
              <h2 id={id("title")} className={styles.formTitle}>
                Send a general enquiry
              </h2>
              <p className={styles.required}>All fields are required unless marked optional.</p>
            </div>

            <div className={styles.phiNotice} role="note">
              <ShieldAlert aria-hidden="true" />
              <p>
                <strong>For general enquiries only.</strong> Please do not include diagnoses,
                medical history, treatment details, insurance numbers or any other health
                information. This demonstration form is not designed for protected health
                information and is not HIPAA-compliant.
              </p>
            </div>

            {submitCount > 0 && errorCount > 0 ? (
              <p className={styles.errorSummary} role="alert">
                <CircleAlert aria-hidden="true" />
                Please review the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`} below.
              </p>
            ) : null}

            <div className={styles.grid}>
              <FormField id={id("name")} label="Full name" error={errors.fullName?.message}>
                {(describedBy) => (
                  <input
                    id={id("name")}
                    type="text"
                    autoComplete="name"
                    className={styles.input}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={describedBy}
                    {...register("fullName")}
                  />
                )}
              </FormField>

              <FormField id={id("email")} label="Email" error={errors.email?.message}>
                {(describedBy) => (
                  <input
                    id={id("email")}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    className={styles.input}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={describedBy}
                    {...register("email")}
                  />
                )}
              </FormField>

              <FormField id={id("phone")} label="Phone" optional error={errors.phone?.message}>
                {(describedBy) => (
                  <input
                    id={id("phone")}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    className={styles.input}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={describedBy}
                    {...register("phone")}
                  />
                )}
              </FormField>

              <FormField id={id("type")} label="Type of enquiry" error={errors.enquiryType?.message}>
                {(describedBy) => (
                  <div className={styles.selectWrap}>
                    <select
                      id={id("type")}
                      className={styles.input}
                      aria-invalid={Boolean(errors.enquiryType)}
                      aria-describedby={describedBy}
                      {...register("enquiryType")}
                    >
                      <option value="" disabled>
                        Choose an option
                      </option>
                      {enquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </FormField>

              <FormField
                id={id("message")}
                label="Message"
                hint="Share a little about what you'd like to know. Please keep it general and avoid any health details."
                error={errors.message?.message}
                className={styles.full}
              >
                {(describedBy) => (
                  <>
                    <textarea
                      id={id("message")}
                      rows={6}
                      maxLength={MESSAGE_MAX}
                      className={`${styles.input} ${styles.textarea}`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={describedBy ? `${describedBy} ${id("count")}` : id("count")}
                      {...register("message")}
                    />
                    <p id={id("count")} className={styles.counter}>
                      {messageLength} / {MESSAGE_MAX} characters
                    </p>
                  </>
                )}
              </FormField>
            </div>

            <div className={styles.checkboxField} data-invalid={Boolean(errors.acknowledgement)}>
              <input
                id={id("ack")}
                type="checkbox"
                className={styles.checkbox}
                aria-invalid={Boolean(errors.acknowledgement)}
                aria-describedby={errors.acknowledgement ? id("ack-error") : undefined}
                {...register("acknowledgement")}
              />
              <label htmlFor={id("ack")}>
                I understand this form is for general enquiries only, and I have not included any
                medical, diagnostic or insurance information.
              </label>
              {errors.acknowledgement?.message ? (
                <p id={id("ack-error")} className={styles.error}>
                  <CircleAlert aria-hidden="true" />
                  {errors.acknowledgement.message}
                </p>
              ) : null}
            </div>

            <div className={styles.actions}>
              <Button type="submit" size="lg" withArrow disabled={isSubmitting} aria-disabled={isSubmitting}>
                {isSubmitting ? "Checking…" : "Send enquiry"}
              </Button>
              <p className={styles.demoNote}>
                Demo mode: submissions are validated but not sent or stored.
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
