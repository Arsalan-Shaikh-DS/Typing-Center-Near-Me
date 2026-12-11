"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { createMiniEnquiryFormSchema, type MiniEnquiryFormValues } from "@/lib/validations/enquiry";
import { submitMiniEnquiry } from "@/app/actions/enquiry";

/**
 * Hero enquiry box. Same schema, server action and copy as the standard
 * enquiry form — only the presentation differs (card with a deep-green
 * header, in the style of the typingcenter.ae hero card).
 */
export function HeroEnquiryCard() {
  const t = useTranslations("miniEnquiryForm");
  const locale = useLocale();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MiniEnquiryFormValues>({
    resolver: zodResolver(createMiniEnquiryFormSchema(locale)),
  });

  const onSubmit = async (values: MiniEnquiryFormValues) => {
    setStatus("idle");
    setServerError(null);
    const result = await submitMiniEnquiry(values, locale, "Homepage Hero");
    if (result.success) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  };

  const fieldClass =
    "w-full h-[54px] ps-12 pe-4 bg-cream border border-surface-variant focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary rounded-xl font-body-md transition-all outline-none text-on-surface placeholder:text-outline";
  const labelClass =
    "block font-label-md text-[12px] font-semibold tracking-[0.08em] uppercase text-on-surface-variant mb-2 ms-1";

  return (
    <div
      id="hero-enquiry"
      className="w-full rounded-[28px] overflow-hidden bg-white border border-surface-variant shadow-[0_30px_70px_rgba(38,69,52,0.14)]"
    >
      <div className="bg-primary px-7 py-6 flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e7dcc3] text-primary">
          <span className="material-symbols-outlined icon-fill text-[24px]" aria-hidden="true">
            support_agent
          </span>
        </span>
        <div>
          <h2 className="font-headline-lg text-[20px] leading-tight font-bold text-white">{t("title")}</h2>
          <p className="font-body-md text-[14px] text-white/75 mt-0.5">{t("subtitle")}</p>
        </div>
      </div>

      <div className="px-7 pt-7 pb-5">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl bg-primary/5 border border-primary/15 p-8 text-center"
              role="status"
            >
              <span className="material-symbols-outlined icon-fill text-primary text-5xl mb-2">check_circle</span>
              <p className="font-label-md text-[17px] font-bold text-primary mb-1">{t("successTitle")}</p>
              <p className="font-body-md text-body-md text-on-surface-variant">{t("successBody")}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 font-label-md text-label-md text-primary underline underline-offset-4"
              >
                {t("submitAnother")}
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >
              <div>
                <label className={labelClass} htmlFor="hero-enquiry-name">
                  {t("fullName")}
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute start-4 top-1/2 -translate-y-1/2 text-outline">
                    person
                  </span>
                  <input
                    {...register("name")}
                    id="hero-enquiry-name"
                    type="text"
                    placeholder={t("fullNamePlaceholder")}
                    aria-invalid={!!errors.name}
                    className={fieldClass}
                  />
                </div>
                {errors.name && <p className="text-error text-xs mt-1 ms-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="hero-enquiry-phone">
                  {t("phone")}
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute start-4 top-1/2 -translate-y-1/2 text-outline">
                    phone_iphone
                  </span>
                  <input
                    {...register("phone")}
                    id="hero-enquiry-phone"
                    type="tel"
                    placeholder="Enter Contact number"
                    maxLength={10}
                    aria-invalid={!!errors.phone}
                    className={fieldClass}
                  />
                </div>
                {errors.phone && <p className="text-error text-xs mt-1 ms-1">{errors.phone.message}</p>}
              </div>

              {status === "error" && serverError && (
                <p className="text-error text-sm text-center">{serverError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[56px] accent-bg accent-shadow text-white font-label-md text-[16px] font-bold rounded-xl hover:-translate-y-0.5 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t("submitting") : t("submit")}
                {!isSubmitting && (
                  <span className="material-symbols-outlined text-[20px] rtl:rotate-180" aria-hidden="true">
                    arrow_forward
                  </span>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="border-t border-surface-variant bg-cream-alt/60 px-7 py-4">
        <p className="text-xs text-on-surface-variant font-body-md flex items-center justify-center gap-1.5">
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">lock</span>
          {t("secureNote")}
        </p>
      </div>
    </div>
  );
}
