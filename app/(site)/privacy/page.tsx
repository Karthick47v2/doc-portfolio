import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — Dr Ganesh",
  description:
    "Privacy information for the Dr Ganesh website — what this site does and does not collect.",
};

export default function PrivacyPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Your privacy matters
          </h1>
        </header>

        <section
          className="section-page pt-0"
          aria-label="Privacy policy content"
        >
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
            <div className="space-y-10 text-copy font-light leading-relaxed text-body">

              {/* About this site */}
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">About this website</div>
                <p>
                  This website provides information about the specialist
                  gynaecology practice of{" "}
                  <strong className="font-medium text-charcoal">
                    Dr Sabaratnam Ganeshananthan (Dr Ganesh)
                  </strong>
                  . It is an informational site — we do not host contact forms,
                  patient portals, or any mechanism for you to submit personal
                  information directly through this website.
                </p>
              </div>

              {/* What we collect */}
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">What this site collects</div>
                <p>
                  This website does not actively collect personal information.
                  We do not use sign-up forms, enquiry forms, or any data
                  capture tools that would result in your personal details being
                  stored by this site.
                </p>
                <p className="mt-3">
                  We aim to keep this website simple. We do not currently use
                  third-party analytics, advertising cookies, or tracking
                  pixels. If tools of this kind are introduced in future, this
                  policy will be updated before they are deployed.
                </p>
              </div>

              {/* Booking portal */}
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Online booking</div>
                <p>
                  The &ldquo;Book an Appointment&rdquo; links on this site
                  redirect you to an external, third-party booking portal. Any
                  personal or health information you provide to that portal is
                  governed by the portal provider&apos;s own privacy policy —
                  not this one. We encourage you to review their policy before
                  submitting information.
                </p>
              </div>

              {/* External links */}
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">External links</div>
                <p>
                  This website links to external websites including RANZCOG,
                  hospital sites, and Medicare. Those sites are governed by
                  their own privacy policies and we are not responsible for
                  their practices.
                </p>
              </div>

              {/* Updates */}
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Updates to this policy</div>
                <p>
                  We may update this page from time to time to reflect changes
                  in how the website operates. Any changes will be published
                  here.
                </p>
              </div>


            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}
