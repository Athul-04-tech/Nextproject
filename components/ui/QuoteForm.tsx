"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().min(1, "Email Address is required").email("Enter a valid email address"),
  phone: z.string().min(1, "Phone Number is required"),
  file: z.any().optional(),
  comments: z.string().optional()
});

type QuoteFormValues = z.infer<typeof quoteSchema>;
type SubmitStatus = "idle" | "success" | "error";
const fieldClass =
  "w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-teal";
const labelClass = "mb-2 block text-sm font-semibold text-brand-dark";

export function QuoteForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onBlur"
  });

  const onSubmit = async (values: QuoteFormValues) => {
    setStatus("idle");
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("comments", values.comments ?? "");

    const fileList = values.file as FileList | undefined;
    if (fileList?.[0]) {
      formData.append("file", fileList[0]);
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="quote-form" className="scroll-mt-28 lg:sticky lg:top-24" aria-labelledby="quote-form-title">
      <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <h2 id="quote-form-title" className="font-heading text-4xl font-bold text-brand-dark">
          Get Your Free Quote
        </h2>
        <p className="mt-2 text-brand-gray">We respond within 1 business day.</p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name *
            </label>
            <input id="name" type="text" className={fieldClass} {...register("name")} />
            {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name.message}</p> : null}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address *
            </label>
            <input id="email" type="email" className={fieldClass} {...register("email")} />
            {errors.email ? <p className="mt-2 text-sm text-red-600">{errors.email.message}</p> : null}
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number *
            </label>
            <input id="phone" type="tel" className={fieldClass} {...register("phone")} />
            {errors.phone ? <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p> : null}
          </div>

          <div>
            <label htmlFor="file" className={labelClass}>
              Upload File (STL, STEP, PDF — optional)
            </label>
            <input
              id="file"
              type="file"
              accept=".stl,.step,.stp,.iges,.igs,.pdf,.zip"
              className={`${fieldClass} text-sm`}
              {...register("file")}
            />
          </div>

          <div>
            <label htmlFor="comments" className={labelClass}>
              Project Details / Comments
            </label>
            <textarea id="comments" rows={4} className={fieldClass} {...register("comments")} />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Submit Quote Request →"
            )}
          </button>

          {status === "success" ? <p className="text-sm font-semibold text-brand-teal">We'll be in touch shortly!</p> : null}
          {status === "error" ? (
            <p className="text-sm font-semibold text-red-600">Something went wrong. Please try again.</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
