import { type FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  CONTACT_LIMITS,
  formatContactPlainText,
  validateContactForm,
  type ContactInput,
} from '../utils/portfolio';

export function Contact() {
  const [form, setForm] = useState<ContactInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoUrl: string;
    plainText: string;
  } | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'email' | 'message' | null>(null);

  const handleCopy = async (target: 'email' | 'message', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 2200);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    const mailtoUrl = buildMailtoUrl(PROFILE.email, form);
    const plainText = formatContactPlainText(form);
    setSubmittedDraft({ mailtoUrl, plainText });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{
        background:
          'radial-gradient(ellipse 55% 55% at 86% 72%, rgba(194,77,131,0.12) 0%, transparent 62%)',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.46fr_0.54fr] lg:gap-16">
          <div>
            <p className="font-mono text-[12px] text-[#d97aa5]">04. Contact</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#f2f2f4] [text-wrap:balance]">
              Have an idea? <span className="text-[#8a8d96]">Let’s build it.</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.75] text-[#a5a8b2]">
              Open to internships, AI &amp; ML collaborations, and project feedback. Send a
              message to prepare a ready-to-send email draft, or reach out directly below.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-[#f2f2f4] transition-colors hover:text-[#d97aa5]"
                >
                  <Mail className="h-4 w-4 text-[#d97aa5]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#b5b7bf] transition-colors hover:text-[#f2f2f4]"
                >
                  {copiedTarget === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#d97aa5]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-white/25 pb-1 font-mono text-[12px] text-[#d5d7df] transition-colors hover:border-[#d97aa5] hover:text-[#d97aa5]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-[13px] font-medium text-[#d5d7df]">
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={CONTACT_LIMITS.maxName + 10}
                  value={form.name}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, name: event.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    if (submittedDraft) setSubmittedDraft(null);
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-xl border border-white/15 bg-[#101217] px-4 py-3.5 text-[15px] text-[#f2f2f4] placeholder:text-[#666973] transition-colors focus:border-[#c24d83] focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-[13px] text-[#f08fb7]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-[13px] font-medium text-[#d5d7df]">
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={CONTACT_LIMITS.maxEmail}
                  value={form.email}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, email: event.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    if (submittedDraft) setSubmittedDraft(null);
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-xl border border-white/15 bg-[#101217] px-4 py-3.5 text-[15px] text-[#f2f2f4] placeholder:text-[#666973] transition-colors focus:border-[#c24d83] focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-[13px] text-[#f08fb7]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor="contact-message" className="text-[13px] font-medium text-[#d5d7df]">
                    Message
                  </label>
                  <span className="font-mono text-[12px] tabular-nums text-[#8a8d96]">
                    {form.message.length}/{CONTACT_LIMITS.maxMessage}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, message: event.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    if (submittedDraft) setSubmittedDraft(null);
                  }}
                  placeholder="Tell me about the project, role, or idea you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#101217] px-4 py-3.5 text-[15px] leading-[1.6] text-[#f2f2f4] placeholder:text-[#666973] transition-colors focus:border-[#c24d83] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-[13px] text-[#f08fb7]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#f2f2f4] px-7 py-3 text-sm font-semibold text-[#08090b] transition-colors duration-200 hover:bg-[#c24d83] hover:text-white sm:w-auto"
              >
                <span>Prepare email message</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {submittedDraft && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-[#c24d83]/45 bg-[#141118] p-5"
              >
                <p className="text-[14px] font-semibold text-[#f2f2f4]">
                  Your email draft is ready.
                </p>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#b5b7bf]">
                  Open it directly in your mail app or copy the formatted message below.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedDraft.mailtoUrl}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#c24d83] px-5 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open mail app</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('message', submittedDraft.plainText)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-[13px] font-medium text-[#e7e8ec] transition-colors hover:border-white/45"
                  >
                    {copiedTarget === 'message' ? (
                      <>
                        <Check className="h-4 w-4 text-[#d97aa5]" aria-hidden="true" />
                        <span>Message copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
