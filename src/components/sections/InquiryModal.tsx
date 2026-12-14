"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Sparkles, X } from "lucide-react";
import { type InquiryTopic, useSite } from "@/context/SiteContext";
import { GlossyIcon } from "@/components/ds/Primitives";

const EMAIL_OR_PHONE_RE = /^([^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9][0-9\s\-().]{6,18})$/;
const SUPPORT_EMAIL_COM = "support@hdnodes.com";
const SUPPORT_EMAIL_VN = "support@hdnodes.vn";

const TOPICS: { id: InquiryTopic; vi: string; en: string }[] = [
  { id: "bespoke", vi: "May đo", en: "Bespoke" },
  { id: "product", vi: "Sản phẩm", en: "Partnership" },
  { id: "brio", vi: "Brio Class", en: "Brio Class" },
];

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
  form?: string;
}

interface ConfirmationState {
  referenceId: string;
  topic: InquiryTopic;
}

export function InquiryModal() {
  const { locale, inquiryOpen, inquiryTopic, closeInquiry } = useSite();
  const isVi = locale === "vi";
  const directEmail = isVi ? SUPPORT_EMAIL_VN : SUPPORT_EMAIL_COM;

  const [topic, setTopic] = useState<InquiryTopic>(inquiryTopic);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);
  const [copied, setCopied] = useState(false);

  const submittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Sync topic and reset transient state whenever modal opens
  useEffect(() => {
    if (!inquiryOpen) return;
    setTopic(inquiryTopic);
    setErrors({});
    setSubmitting(false);
    submittingRef.current = false;
    setConfirmation(null);
    setCopied(false);
  }, [inquiryOpen, inquiryTopic]);

  // Escape key handler & body scroll lock
  useEffect(() => {
    if (!inquiryOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeInquiry();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [inquiryOpen, closeInquiry]);

  if (!inquiryOpen) return null;

  const getErrorCopy = (code: "invalid_name" | "invalid_contact" | "message_too_long" | "bad_request") => {
    if (code === "invalid_name") {
      return isVi
        ? "Vui lòng nhập tên hợp lệ (2–120 ký tự)."
        : "Please enter a valid name (2–120 characters).";
    }
    if (code === "invalid_contact") {
      return isVi
        ? "Vui lòng nhập email hoặc số điện thoại hợp lệ."
        : "Please enter a valid email or phone number.";
    }
    if (code === "message_too_long") {
      return isVi
        ? "Ghi chú tối đa 2000 ký tự."
        : "Note must be 2000 characters or fewer.";
    }
    return isVi
      ? `Không thể gửi yêu cầu. Vui lòng thử lại hoặc gửi email tới ${SUPPORT_EMAIL_VN}.`
      : `Could not submit inquiry. Please retry or email ${SUPPORT_EMAIL_COM}.`;
  };

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanName.length > 120) {
      next.name = getErrorCopy("invalid_name");
    }
    if (!EMAIL_OR_PHONE_RE.test(cleanContact) || cleanContact.length > 160) {
      next.contact = getErrorCopy("invalid_contact");
    }
    if (cleanMessage.length > 2000) {
      next.message = getErrorCopy("message_too_long");
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          contact: contact.trim(),
          message: message.trim(),
          locale,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        topic?: InquiryTopic;
      };

      if (!res.ok || !data.ok) {
        if (data.error === "invalid_name") {
          setErrors({ name: getErrorCopy("invalid_name") });
        } else if (data.error === "invalid_contact") {
          setErrors({ contact: getErrorCopy("invalid_contact") });
        } else if (data.error === "message_too_long") {
          setErrors({ message: getErrorCopy("message_too_long") });
        } else {
          setErrors({ form: getErrorCopy("bad_request") });
        }
        return;
      }

      setConfirmation({
        referenceId: data.referenceId ?? "HDN-CONFIRMED",
        topic: data.topic ?? topic,
      });
      setName("");
      setContact("");
      setMessage("");
    } catch {
      setErrors({ form: getErrorCopy("bad_request") });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(directEmail);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const notePlaceholder =
    topic === "brio"
      ? isVi
        ? "Triển khai Brio Class cho trung tâm hoặc giáo viên..."
        : "Brio Class setup for schools or educators..."
      : topic === "product"
      ? isVi
        ? "Ý tưởng hợp tác hoặc tích hợp hệ sinh thái..."
        : "Product partnership or integration scope..."
      : isVi
      ? "Hệ thống cần xây dựng, quy mô & tiến độ..."
      : "System to build, scale & target timeline...";

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInquiry();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#131318]/55 backdrop-blur-md"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hdn-inquiry-dialog-title"
        className="relative w-full max-w-[490px] rounded-[24px] bg-white border border-[#5c2e92]/14 shadow-[0_32px_72px_-16px_rgba(19,19,24,0.38),0_0_0_1px_rgba(255,255,255,0.85)] overflow-hidden"
      >
        {/* Subtle Top Lavender Glow Strip */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#5c2e92] via-[#9f70ea] to-[#ffc10f]"
        />

        <div className="p-5 sm:p-7">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <GlossyIcon tone="violet" size="sm">
                <Sparkles className="w-3.5 h-3.5 stroke-[2.3]" />
              </GlossyIcon>
              <div>
                <h2
                  id="hdn-inquiry-dialog-title"
                  className="font-sans font-bold text-[20px] sm:text-[22px] leading-[1.15] tracking-[-0.03em] text-[#15171c]"
                >
                  {confirmation
                    ? isVi
                      ? "Đã nhận thông tin"
                      : "Inquiry received"
                    : isVi
                    ? "Khởi động cùng HDNodes"
                    : "Start with HDNodes"}
                </h2>
                <p className="mt-0.5 text-[12.5px] font-medium text-[#5f6571]">
                  {confirmation
                    ? isVi
                      ? "Yêu cầu đã được ghi nhận vào hệ thống."
                      : "Your request has been logged."
                    : isVi
                    ? "Làm việc trực tiếp cùng Dave Nguyen & Kelvin Pham."
                    : "Direct founder engagement with Dave Nguyen & Kelvin Pham."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeInquiry}
              aria-label={isVi ? "Đóng hộp thoại" : "Close dialog"}
              className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f5f4f8] text-[#464b56] hover:bg-[#ebe7f5] hover:text-[#15171c] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
            >
              <X className="w-4 h-4 stroke-[2.3]" />
            </button>
          </div>

          {confirmation ? (
            /* Tactile Confirmation State */
            <div className="mt-6">
              <div className="rounded-2xl bg-gradient-to-b from-[#f7f4fc] to-[#fcfbff] border border-[#5c2e92]/14 p-5">
                <div className="flex items-center gap-3">
                  <GlossyIcon tone="jade" size="md">
                    <Check className="w-4 h-4 stroke-[2.6]" />
                  </GlossyIcon>
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#5f6571]">
                      {isVi ? "Mã tham chiếu" : "Reference code"}
                    </div>
                    <div className="font-sans font-bold text-[17px] tracking-[-0.02em] tabular-nums text-[#5c2e92]">
                      {confirmation.referenceId}
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-[14px] leading-[1.5] font-medium text-[#15171c]">
                  {isVi
                    ? "Dave Nguyen & Kelvin Pham sẽ phản hồi trực tiếp trong 24 giờ."
                    : "Dave Nguyen & Kelvin Pham respond directly within 24 hours."}
                </p>

                {/* One-click Copy & Mailto Bar */}
                <div className="mt-4 pt-3.5 border-t border-[#e5e1eb]/80 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${directEmail}?subject=${encodeURIComponent(
                      `HDNodes [${confirmation.referenceId}]`
                    )}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5c2e92] hover:text-[#2c225f] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{directEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#5c2e92]/16 text-[12.5px] font-semibold text-[#15171c] hover:bg-[#f2ecfa]/60 cursor-pointer shadow-[0_1px_3px_rgba(21,23,28,0.05)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#177e4b]" />
                        <span>{isVi ? "Đã sao chép" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#5c2e92]" />
                        <span>{isVi ? "Sao chép email" : "Copy email"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={closeInquiry}
                  className="h-[42px] px-5 rounded-[12px] bg-gradient-to-b from-[#272730] to-[#131318] text-white text-[14px] font-semibold tracking-[-0.015em] cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-6px_rgba(21,23,28,0.38)] hover:from-[#2f2e3b] hover:to-[#181720] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
                >
                  {isVi ? "Hoàn tất" : "Done"}
                </button>
              </div>
            </div>
          ) : (
            /* Concise Project Inquiry Form */
            <form onSubmit={handleSubmit} noValidate className="mt-5">
              {/* 3 Balanced Single-Row Pill Topic Tabs */}
              <div
                role="tablist"
                aria-label={isVi ? "Chủ đề liên hệ" : "Inquiry topic"}
                className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#f5f4f8] border border-[#e5e1eb]/80"
              >
                {TOPICS.map((item) => {
                  const active = topic === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTopic(item.id)}
                      className={`w-full py-2 px-2 sm:px-3 rounded-xl text-[12.5px] sm:text-[13px] font-semibold tracking-[-0.015em] whitespace-nowrap text-center cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] ${
                        active
                          ? "bg-gradient-to-b from-[#7d47c5] to-[#5c2e92] text-white shadow-[0_4px_10px_rgba(92,46,146,0.28),inset_0_1px_0_rgba(255,255,255,0.3)]"
                          : "text-[#464b56] hover:text-[#15171c] hover:bg-white/70"
                      }`}
                    >
                      {isVi ? item.vi : item.en}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3.5">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="hdn-inquiry-name"
                    className="block text-[12.5px] font-semibold text-[#15171c] mb-1"
                  >
                    {isVi ? "Tên hoặc doanh nghiệp" : "Name or company"}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="hdn-inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={isVi ? "Nguyễn Minh · Công ty ABC" : "Alex Morgan · Acme Corp"}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "hdn-err-name" : undefined}
                    className={`w-full h-[42px] px-3.5 rounded-xl bg-[#f7f8fa] border text-[14px] font-medium text-[#15171c] placeholder:text-[#8a909b] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-[#c82534] focus:ring-[#c82534]/30"
                        : "border-[#e5e1eb] focus:border-[#8655c8] focus:ring-[#8655c8]/25"
                    }`}
                  />
                  {errors.name && (
                    <p id="hdn-err-name" role="alert" className="mt-1 text-[12px] font-medium text-[#c82534]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Contact Field */}
                <div>
                  <label
                    htmlFor="hdn-inquiry-contact"
                    className="block text-[12.5px] font-semibold text-[#15171c] mb-1"
                  >
                    {isVi ? "Email hoặc số điện thoại" : "Email or phone"}
                  </label>
                  <input
                    id="hdn-inquiry-contact"
                    name="contact"
                    type="text"
                    autoComplete="email"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder={isVi ? "ban@congty.vn hoặc 0901 234 567" : "you@company.com or +1 415 555 0192"}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? "hdn-err-contact" : undefined}
                    className={`w-full h-[42px] px-3.5 rounded-xl bg-[#f7f8fa] border text-[14px] font-medium text-[#15171c] placeholder:text-[#8a909b] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.contact
                        ? "border-[#c82534] focus:ring-[#c82534]/30"
                        : "border-[#e5e1eb] focus:border-[#8655c8] focus:ring-[#8655c8]/25"
                    }`}
                  />
                  {errors.contact && (
                    <p id="hdn-err-contact" role="alert" className="mt-1 text-[12px] font-medium text-[#c82534]">
                      {errors.contact}
                    </p>
                  )}
                </div>

                {/* Optional 1-Line Message Field */}
                <div>
                  <label
                    htmlFor="hdn-inquiry-message"
                    className="block text-[12.5px] font-semibold text-[#15171c] mb-1"
                  >
                    {isVi ? "Ghi chú ngắn (tuỳ chọn)" : "Brief note (optional)"}
                  </label>
                  <input
                    id="hdn-inquiry-message"
                    name="message"
                    type="text"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={notePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "hdn-err-message" : undefined}
                    className={`w-full h-[42px] px-3.5 rounded-xl bg-[#f7f8fa] border text-[14px] font-medium text-[#15171c] placeholder:text-[#8a909b] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? "border-[#c82534] focus:ring-[#c82534]/30"
                        : "border-[#e5e1eb] focus:border-[#8655c8] focus:ring-[#8655c8]/25"
                    }`}
                  />
                  {errors.message && (
                    <p id="hdn-err-message" role="alert" className="mt-1 text-[12px] font-medium text-[#c82534]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {errors.form && (
                <p role="alert" className="mt-3 text-[12.5px] font-medium text-[#c82534]">
                  {errors.form}
                </p>
              )}

              {/* Submit Keycap CTA + Direct Email Fallback */}
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#e5e1eb]/80">
                <a
                  href={`mailto:${directEmail}`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#5f6571] hover:text-[#5c2e92] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{directEmail}</span>
                </a>

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="group inline-flex items-center justify-between gap-3 h-[44px] pl-[18px] pr-[5px] rounded-[13px] bg-gradient-to-b from-[#272730] to-[#131318] text-white text-[14px] font-semibold tracking-[-0.015em] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-8px_rgba(21,23,28,0.42)] hover:from-[#2f2e3b] hover:to-[#181720] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] focus-visible:ring-offset-2"
                >
                  <span>
                    {submitting
                      ? isVi
                        ? "Đang gửi..."
                        : "Sending..."
                      : isVi
                      ? "Gửi yêu cầu"
                      : "Send inquiry"}
                  </span>
                  <span className="w-[34px] h-[34px] rounded-[9px] shrink-0 inline-flex items-center justify-center bg-gradient-to-br from-[#a87bf0] via-[#753fbd] to-[#5c2e92] text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.55),inset_0_-2px_3px_rgba(29,12,62,0.4)]">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
