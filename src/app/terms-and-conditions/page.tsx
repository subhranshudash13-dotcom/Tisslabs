import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | TIS Labs",
  description:
    "Terms and Conditions governing access to and use of the TIS Labs website, content, resources and related services.",
};

export default function TermsAndConditionsPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar />

      <main className="flex-1 pt-16">
        <article className="mx-auto max-w-4xl px-6 md:px-8 py-8 sm:py-10 space-y-5 text-[13.5px] leading-[1.5] text-[#334155]">
          <header className="space-y-1 pb-4 border-b border-[#E2E8F0]">
            <h1 className="text-[24px] sm:text-[26px] font-bold leading-[1.2] text-[#0A2540]">
              Terms and Conditions
            </h1>
            <p className="text-[12.5px] text-[#475569]">
              Last Updated: 3rd January 2026
            </p>
          </header>

          {/* Intro */}
          <div className="space-y-2">
                <p>
                  Welcome to TIS Labs. These Terms and Conditions govern your
                  access to and use of the TIS Labs website, its content,
                  resources, and related services.
                </p>
                <p>
                  By accessing or using this website, you agree to comply with
                  these Terms and Conditions. If you do not agree with any part
                  of these terms, please discontinue using the website.
                </p>
              </div>

              {/* 1 */}
              <section id="about-tis-labs" className="scroll-mt-24 space-y-2">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  1. About TIS Labs
                </h2>
                <p>
                  TIS Labs is a technology infrastructure and systems
                  integration company providing solutions across
                  high-performance computing, AI infrastructure, private cloud,
                  virtualization, managed infrastructure, Linux and open-source
                  technologies, storage systems, and information security.
                </p>
                <p>
                  The website is intended to provide information about our
                  organization, services, technologies, partners, resources, and
                  career opportunities.
                </p>
              </section>

              {/* 2 */}
              <section id="use-of-website" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  2. Use of Website
                </h2>
                <p>
                  You agree to use this website only for lawful purposes and in
                  a manner that does not restrict or interfere with its
                  operation.
                </p>
                <p>You must not:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>
                    Attempt to gain unauthorized access to the website or its
                    systems.
                  </li>
                  <li>
                    Introduce viruses, malware, or other harmful software.
                  </li>
                  <li>Use the website for fraudulent or unlawful activities.</li>
                  <li>
                    Collect personal information about other users without
                    authorization.
                  </li>
                  <li>
                    Attempt to disrupt the availability, performance, or
                    security of the website.
                  </li>
                  <li>
                    Reproduce or misuse website content without appropriate
                    permission.
                  </li>
                </ul>
              </section>

              {/* 3 */}
              <section id="intellectual-property" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  3. Intellectual Property
                </h2>
                <p>
                  Unless otherwise stated, all content on this website,
                  including text, graphics, logos, designs, images, documents,
                  and other materials, belongs to TIS Labs or its respective
                  licensors.
                </p>
                <p>
                  You may not reproduce, distribute, modify, publish, or
                  commercially exploit any content without prior written
                  permission from TIS Labs.
                </p>
                <p>
                  All third-party trademarks, product names, and logos remain
                  the property of their respective owners.
                </p>
              </section>

              {/* 4 */}
              <section id="services-engagements" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  4. Services and Engagements
                </h2>
                <p>
                  The information presented on this website is for general
                  informational purposes only and does not constitute a binding
                  commercial offer.
                </p>
                <p>
                  The scope, pricing, deliverables, timelines, warranties, and
                  other conditions applicable to any engagement with TIS Labs
                  will be governed by a separate written agreement, proposal, or
                  statement of work.
                </p>
                <p>
                  In the event of a conflict between these website Terms and
                  Conditions and a signed commercial agreement, the signed
                  commercial agreement will prevail.
                </p>
              </section>

              {/* 5 */}
              <section id="resource-center" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  5. Resource Center
                </h2>
                <p>
                  The TIS Labs Resource Center may provide access to articles,
                  case studies, guides, and other informational materials.
                </p>
                <p>
                  These resources are provided for general information and
                  educational purposes. While we aim to provide accurate and
                  relevant information, we do not guarantee that all resources
                  will remain complete, accurate, or up to date.
                </p>
                <p>
                  Users are responsible for evaluating whether the information
                  is appropriate for their specific requirements.
                </p>
              </section>

              {/* 6 */}
              <section id="third-party-links" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  6. Third-Party Links and Services
                </h2>
                <p>
                  Our website may contain links to third-party websites,
                  technology providers, partner platforms, social media
                  channels, and external services.
                </p>
                <p>
                  These third-party websites and services are governed by their
                  respective terms and privacy policies. TIS Labs is not
                  responsible for their content, availability, security, or
                  practices.
                </p>
              </section>

              {/* 7 */}
              <section id="partner-client-info" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  7. Partner and Client Information
                </h2>
                <p>
                  The website may display the names, logos, technologies, and
                  case studies of our partners, technology providers, and
                  clients.
                </p>
                <p>
                  Such references are provided for informational purposes.
                  Unless expressly stated, they should not be interpreted as an
                  endorsement, warranty, or guarantee by the respective
                  organizations.
                </p>
              </section>

              {/* 8 */}
              <section id="career-opportunities" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  8. Career Opportunities
                </h2>
                <p>
                  The{" "}
                  <Link
                    href="/careers"
                    className="text-[#0284C7] hover:underline"
                  >
                    Careers section
                  </Link>{" "}
                  may provide information about employment opportunities and
                  allow individuals to submit job applications.
                </p>
                <p>
                  Submitting an application does not guarantee employment or
                  create an employment relationship with TIS Labs.
                </p>
                <p>
                  Applicants are responsible for providing accurate and complete
                  information. We reserve the right to verify submitted
                  information as part of our recruitment process.
                </p>
              </section>

              {/* 9 */}
              <section id="disclaimer" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  9. Disclaimer
                </h2>
                <p>
                  The website and its content are provided on an &ldquo;as
                  is&rdquo; and &ldquo;as available&rdquo; basis.
                </p>
                <p>
                  To the extent permitted by applicable law, TIS Labs makes no
                  warranties, express or implied, regarding the accuracy,
                  completeness, reliability, or availability of the website and
                  its content.
                </p>
                <p>
                  We do not guarantee that the website will be uninterrupted,
                  error-free, or free from harmful components.
                </p>
              </section>

              {/* 10 */}
              <section id="limitation-of-liability" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  10. Limitation of Liability
                </h2>
                <p>
                  To the extent permitted by applicable law, TIS Labs shall not
                  be liable for any direct, indirect, incidental, consequential,
                  or special damages arising from the use of, or inability to
                  use, this website or reliance on its content.
                </p>
                <p>
                  This includes, without limitation, loss of data, revenue,
                  profits, business opportunities, or business interruption.
                </p>
              </section>

              {/* 11 */}
              <section id="indemnification" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  11. Indemnification
                </h2>
                <p>
                  You agree to indemnify and hold harmless TIS Labs, its
                  employees, directors, and representatives from claims,
                  liabilities, losses, or expenses arising from your misuse of
                  the website, violation of these Terms and Conditions, or
                  infringement of third-party rights.
                </p>
              </section>

              {/* 12 */}
              <section id="privacy-data-protection" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  12. Privacy and Data Protection
                </h2>
                <p>
                  Your use of this website may involve the collection and
                  processing of personal information.
                </p>
                <p>
                  Please refer to our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#0284C7] hover:underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  to understand what information we collect, how we use it, and
                  how we protect your personal data.
                </p>
              </section>

              {/* 13 */}
              <section id="availability" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  13. Website Availability and Modifications
                </h2>
                <p>
                  We reserve the right to modify, suspend, or discontinue any
                  part of the website at any time without prior notice.
                </p>
                <p>
                  We may also update website content, resources, and service
                  descriptions as our business and technology offerings evolve.
                </p>
              </section>

              {/* 14 */}
              <section id="changes" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  14. Changes to Terms and Conditions
                </h2>
                <p>
                  TIS Labs reserves the right to update or modify these Terms
                  and Conditions at any time.
                </p>
                <p>
                  Any changes will become effective when published on this page,
                  with the revised Last Updated date. Your continued use of the
                  website following such changes constitutes acceptance of the
                  updated terms.
                </p>
              </section>

              {/* 15 */}
              <section id="governing-law" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  15. Governing Law and Jurisdiction
                </h2>
                <p>
                  These Terms and Conditions shall be governed by and
                  interpreted in accordance with the laws of India.
                </p>
                <p>
                  Subject to applicable law, any disputes arising from the use
                  of this website shall be subject to the jurisdiction of the
                  courts in Kolkata, West Bengal, India.
                </p>
              </section>

              {/* 16 */}
              <section id="contact-us" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  16. Contact Us
                </h2>
                <p>
                  If you have any questions regarding these Terms and
                  Conditions, please contact us at:
                </p>

                <address className="not-italic space-y-0.5 text-[13.5px] text-[#334155]">
                  <p className="font-semibold">TIS Labs Private Limited</p>
                  <p>
                    <span className="text-[#475569]">Email:</span>{" "}
                    <a
                      href="mailto:info@tislabs.in"
                      className="text-[#0284C7] hover:underline"
                    >
                      info@tislabs.in
                    </a>
                  </p>
                  <p>
                    <span className="text-[#475569]">Address:</span> ASO-511,
                    Astra Towers, Action Area IIC, New Town, Kolkata, West
                    Bengal, India – 700161
                  </p>
                  <p>
                    <span className="text-[#475569]">Website:</span>{" "}
                    <a
                      href="https://tislabs.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0284C7] hover:underline"
                    >
                      tislabs.in
                    </a>
                  </p>
                </address>
              </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
