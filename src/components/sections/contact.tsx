import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { socials, location } from "@/data/socials";
import { calendlyThirtyMinUrl, submitContactLead } from "@/lib/contact-lead";

const projectTypes = [
  "Web App",
  "Mobile App",
  "Backend / API",
  "End-to-end Product",
  "Something Else",
] as const;

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  company: z.string().trim().max(120, "Keep this under 120 characters."),
  type: z.enum(projectTypes, { errorMap: () => ({ message: "Choose a project type." }) }),
  message: z
    .string()
    .trim()
    .min(20, "Share a little more so I can give you a useful reply.")
    .max(2000, "Keep your message under 2,000 characters."),
  website: z.string().max(0),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const fieldClassName =
  "mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 text-base font-normal normal-case tracking-normal text-foreground outline-none transition placeholder:text-muted-foreground hover:border-highlight/70 focus:border-highlight focus:bg-white/[0.08] focus:ring-2 focus:ring-highlight/50 aria-[invalid=true]:border-red-200 aria-[invalid=true]:focus:ring-red-200/50";

export function Contact() {
  const submitLead = useServerFn(submitContactLead);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contactMode, setContactMode] = useState<"direct" | "meeting">("direct");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", company: "", type: undefined, message: "", website: "" },
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setError(null);
    setSent(false);

    try {
      await submitLead({ data: values });
      reset();
      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your message could not be sent. Please try again.",
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-background section-space text-foreground"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] noise-overlay mix-blend-overlay" />

      <MaxWidthWrapper className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
              <span className="h-px w-8 bg-current opacity-70" />
              Contact
            </div>
            <h2 className="mt-6 section-title">
              Let’s build
              <br />
              <span className="text-highlight">something useful.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-foreground">
              Tell me what you&apos;re building. I&apos;ll reply within one business day with next
              steps, a rough timeline, and honest thoughts.
            </p>

            <div className="mt-12 space-y-6 border-t border-border pt-8">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border pb-4 text-sm"
                >
                  <span className="text-sm font-medium">{social.label}</span>
                  <span className="flex min-w-0 items-center gap-2 break-all text-muted-foreground transition group-hover:text-highlight">
                    {social.handle}
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              ))}
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {location}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex max-w-full rounded-full border border-border bg-secondary p-1">
              <ModeButton
                active={contactMode === "direct"}
                onClick={() => setContactMode("direct")}
                label="Send a brief"
              />
              <ModeButton
                active={contactMode === "meeting"}
                onClick={() => setContactMode("meeting")}
                label="Book a call"
              />
            </div>

            {contactMode === "direct" ? (
              <form className="mt-8" noValidate onSubmit={handleSubmit(onSubmit)}>
                <input
                  {...register("website")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />
                <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
                  <FormField
                    label="Name"
                    errorId="name-error"
                    error={errors.name?.message}
                    required
                  >
                    <input
                      {...register("name")}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={fieldClassName}
                      placeholder="Your name"
                    />
                  </FormField>
                  <FormField
                    label="Email"
                    errorId="email-error"
                    error={errors.email?.message}
                    required
                  >
                    <input
                      {...register("email")}
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={fieldClassName}
                      placeholder="you@company.com"
                    />
                  </FormField>
                  <FormField
                    label="Company"
                    errorId="company-error"
                    error={errors.company?.message}
                  >
                    <input
                      {...register("company")}
                      autoComplete="organization"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? "company-error" : undefined}
                      className={fieldClassName}
                      placeholder="Optional"
                    />
                  </FormField>
                  <FormField
                    label="Project type"
                    errorId="type-error"
                    error={errors.type?.message}
                    required
                  >
                    <select
                      {...register("type")}
                      aria-invalid={Boolean(errors.type)}
                      aria-describedby={errors.type ? "type-error" : undefined}
                      className={fieldClassName}
                      defaultValue=""
                    >
                      <option value="" disabled className="bg-card text-foreground">
                        Select a project type
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-card text-foreground">
                          {type}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <div className="mt-7">
                  <FormField
                    label="Project brief"
                    errorId="message-error"
                    error={errors.message?.message}
                    required
                  >
                    <textarea
                      {...register("message")}
                      rows={6}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${fieldClassName} resize-y`}
                      placeholder="What are you building, who is it for, and what does success look like?"
                    />
                  </FormField>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="button-primary mt-8 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending…" : sent ? "Message sent" : "Send message"}
                  <ArrowUpRight size={16} />
                </button>

                {sent ? (
                  <p className="mt-4 text-sm font-medium text-highlight" role="status">
                    Thanks - your message is on its way.
                  </p>
                ) : null}
                {error ? (
                  <p className="mt-4 text-sm font-medium text-red-100" role="alert">
                    {error}
                  </p>
                ) : null}

                <p className="mt-6 text-sm text-foreground">
                  Prefer live alignment?{" "}
                  <a
                    href={calendlyThirtyMinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-highlight underline decoration-highlight/70 underline-offset-4 hover:text-foreground"
                  >
                    Book a 30-minute call
                  </a>
                  .
                </p>
              </form>
            ) : (
              <div className="mt-8 rounded-2xl border border-border bg-card p-8 backdrop-blur-sm sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <CalendarClock size={14} />
                  Calendly
                </div>
                <h3 className="mt-5 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                  30 minutes to map your project clearly.
                </h3>
                <p className="mt-4 max-w-md text-foreground">
                  Ideal if you want fast technical direction, scope feedback, or delivery planning
                  before kickoff.
                </p>
                <a
                  href={calendlyThirtyMinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button-primary mt-8"
                >
                  Schedule the call
                  <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

function FormField({
  label,
  errorId,
  error,
  required = false,
  children,
}: {
  label: string;
  errorId: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
      {label}
      {required ? (
        <span aria-hidden="true" className="ml-1 text-highlight">
          *
        </span>
      ) : null}
      {children}
      {error ? (
        <span
          id={errorId}
          className="mt-2 block normal-case tracking-normal text-red-100"
          role="alert"
        >
          {error}
        </span>
      ) : null}
    </label>
  );
}

function ModeButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition ${active ? "bg-highlight text-ink" : "text-foreground hover:text-foreground"}`}
    >
      {label}
    </button>
  );
}
