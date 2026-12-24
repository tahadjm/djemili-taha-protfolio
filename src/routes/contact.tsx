import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/layout/footer";
import { SiteLayout } from "@/components/layout/site-layout";
import { ContactForm } from "@/components/sections/contact-form";
import { PillLink } from "@/components/shared/round-link";
import { email, phone } from "@/data/socials";
import { calendlyThirtyMinUrl } from "@/lib/contact-lead";
import { breadcrumbs, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact Taha Djemili | Hire a Full-Stack Engineer",
      description:
        "Tell Taha Djemili about your web app, mobile app or API. Send a message, email him or book a 30-minute call. Remote from Annaba, Algeria.",
      path: "/contact",
      jsonLd: [breadcrumbs([["Contact", "/contact"]])],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout
      footer={
        <Footer>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="sr-only">Send a message</h2>
              <ContactForm />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="text-xl sm:text-2xl">Prefer to talk?</h2>
              <div className="mt-6 flex flex-col items-start gap-3 [--fill-text:var(--ink)] [--fill:var(--marigold)]">
                <PillLink to={calendlyThirtyMinUrl}>Book a 30-minute call</PillLink>
                <PillLink to={`mailto:${email}`}>{email}</PillLink>
                <PillLink to={phone.href}>{phone.label}</PillLink>
              </div>
            </div>
          </div>
        </Footer>
      }
    >
      <div className="wrap pb-24 pt-40 sm:pb-32 sm:pt-52">
        <h1 className="title-xl max-w-[13ch]">Tell me what you’re building</h1>
        <p className="lead mt-8 max-w-xl">
          A few lines are enough. I read every message and reply within one business day.
        </p>
      </div>
    </SiteLayout>
  );
}
