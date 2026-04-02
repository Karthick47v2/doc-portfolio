import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — Dr Ganesh",
  description: "A short privacy policy for this website.",
};

export default function PrivacyPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Privacy Policy</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Your privacy matters
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            A short summary of what this website collects, how it&apos;s used,
            and how to contact us if you have questions.
          </p>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Privacy policy content">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
            <div className="space-y-8 text-copy font-light leading-relaxed text-body">
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">What we collect</div>
                <p>
                  If you submit an enquiry via this website, you may provide
                  personal information such as your name, email address, phone
                  number, and your message.
                </p>
              </div>

              <div>
                <div className="type-eyebrow mb-2.5 text-gold">How we use it</div>
                <p>
                  We use enquiry information to respond to your request and to
                  communicate with you about your enquiry or appointment.
                </p>
              </div>

              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Sharing</div>
                <p>
                  We do not sell personal information. We only share information
                  when needed to operate the website or respond to your enquiry
                  (for example, using a form delivery service to send your
                  message to the practice inbox).
                </p>
              </div>

              <div>
                <div className="type-eyebrow mb-2.5 text-gold">External links</div>
                <p>
                  This website may link to external websites. Their privacy
                  practices are governed by their own policies.
                </p>
              </div>

              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Cookies</div>
                <p>
                  We aim to keep this website simple. If analytics or additional
                  tools are introduced in future, this page will be updated.
                </p>
              </div>

              <div className="rounded-2xl border border-border-soft bg-blush p-6">
                <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                  Contact
                </div>
                <p className="mt-2">
                  If you have questions about privacy, please contact us via the{" "}
                  <a
                    href="/contact"
                    className="text-purple underline-offset-2 hover:underline"
                  >
                    contact page
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

