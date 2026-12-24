import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { useId, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Magnetic } from "@/components/motion/magnetic";
import { email as contactEmail } from "@/data/socials";
import { submitContactLead } from "@/lib/contact-lead";

const projectTypes = [
  "Web app",
  "Mobile app",
  "Backend or API",
  "Complete product",
  "A job opportunity",
  "Something else",
] as const;

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Keep this under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  company: z.string().trim().max(120, "Keep this under 120 characters."),
  type: z.enum(projectTypes, { errorMap: () => ({ message: "Please choose one." }) }),
  message: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(2000, "Keep your message under 2,000 characters."),
  website: z.string().max(0),
});

type Values = z.infer<typeof schema>;

const field =
  "mt-3 w-full rounded-none border-0 border-b border-input bg-transparent pb-4 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-marigold aria-[invalid=true]:border-destructive";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    className: string;
  }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="py-6">
      <label htmlFor={id} className="text-xl sm:text-2xl">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: field,
      })}
      {error ? (
        <p id={errorId} role="alert" className="mt-3 text-base text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const submitLead = useServerFn(submitContactLead);
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", company: "", message: "", website: "" },
  });

  async function onSubmit(values: Values) {
    setStatus("idle");
    try {
      await submitLead({ data: values });
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      {/* Hidden from people. Bots that fill it in are rejected. */}
      <input
        {...register("website")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <Field label="What’s your name?" error={errors.name?.message}>
        {(props) => <input {...props} {...register("name")} autoComplete="name" />}
      </Field>
      <Field label="What’s your email?" error={errors.email?.message}>
        {(props) => <input {...props} {...register("email")} type="email" autoComplete="email" />}
      </Field>
      <Field label="Where do you work? (optional)" error={errors.company?.message}>
        {(props) => <input {...props} {...register("company")} autoComplete="organization" />}
      </Field>
      <Field label="What do you need help with?" error={errors.type?.message}>
        {(props) => (
          <select {...props} {...register("type")} defaultValue="">
            <option value="" disabled className="text-ink">
              Choose one
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type} className="text-ink">
                {type}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Tell me about it" error={errors.message?.message}>
        {(props) => (
          <textarea
            {...props}
            {...register("message")}
            rows={5}
            placeholder="What are you building, who is it for, and when do you need it?"
          />
        )}
      </Field>

      <div className="mt-10 flex flex-wrap items-center gap-8">
        <Magnetic className="w-fit">
          <button
            type="submit"
            disabled={isSubmitting}
            className="fill grid size-40 place-items-center rounded-full bg-marigold text-base text-ink [--fill-text:var(--ink)] [--fill:var(--paper)] disabled:opacity-60"
          >
            {isSubmitting ? "Sending" : "Send message"}
          </button>
        </Magnetic>
        <p role="status" className="max-w-xs text-base">
          {status === "sent" ? "Thank you. Your message is sent, and I’ll reply by email." : null}
          {status === "failed" ? (
            <>
              Your message didn’t go through. Please email me at{" "}
              <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
                {contactEmail}
              </a>
              .
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}
