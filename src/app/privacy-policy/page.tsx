import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | TIS Labs",
  description:
    "How TIS Labs collects, uses, stores and protects personal information across our website, Resource Center, Careers page, contact forms and enquiry processes.",
};

export default function PrivacyPolicyPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar />

      <main className="flex-1 pt-16">
        <article className="mx-auto max-w-4xl px-6 md:px-8 py-8 sm:py-10 space-y-5 text-[13.5px] leading-[1.5] text-[#334155]">
          <header className="space-y-1 pb-4 border-b border-[#E2E8F0]">
            <h1 className="text-[24px] sm:text-[26px] font-bold leading-[1.2] text-[#0A2540]">
              Privacy Policy
            </h1>
            <p className="text-[12.5px] text-[#475569]">
              Last Updated: 3rd January, 2026
            </p>
            <p className="pt-1.5 text-[13.5px] leading-[1.5] text-[#334155]">
              This Privacy Policy is designed around the proposed TIS Labs
              website, including the Resource Center, Careers page, contact
              forms, appointment booking integrations and business enquiry
              processes.
            </p>
          </header>

          {/* Intro */}
          <div className="space-y-2">
                <p>
                  At TIS Labs, we respect your privacy and are committed to
                  protecting the personal information you share with us. This
                  Privacy Policy explains how we collect, use, store and protect
                  your information when you visit our website, interact with our
                  services or communicate with our team.
                </p>
                <p>
                  By using this website, you acknowledge the practices described
                  in this Privacy Policy.
                </p>
              </div>

              {/* 1 */}
              <section id="information-we-collect" className="scroll-mt-24 space-y-2.5">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  1. Information We Collect
                </h2>
                <p>We may collect the following categories of information:</p>

                <div className="space-y-1.5">
                  <h3 className="text-[14px] font-semibold text-[#0A2540]">
                    1.1 Personal Information
                  </h3>
                  <p>
                    Information that you voluntarily provide through our website
                    or communications, including:
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Company name</li>
                    <li>Job title</li>
                    <li>Country and location</li>
                    <li>Professional information</li>
                    <li>
                      Any additional information provided through enquiries or
                      applications
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[14px] font-semibold text-[#0A2540]">
                    1.2 Website Usage Information
                  </h3>
                  <p>
                    When you visit our website, we may automatically collect:
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    <li>IP address</li>
                    <li>Browser type and version</li>
                    <li>Device information</li>
                    <li>Operating system</li>
                    <li>Pages visited</li>
                    <li>Time spent on the website</li>
                    <li>Referring website</li>
                    <li>General website interaction and usage data</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[14px] font-semibold text-[#0A2540]">
                    1.3 Business Enquiry Information
                  </h3>
                  <p>
                    When you submit a business enquiry, request a consultation
                    or schedule a meeting, we may collect:
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    <li>Company details</li>
                    <li>Business requirements</li>
                    <li>Services of interest</li>
                    <li>Project-related information</li>
                    <li>Communication history</li>
                    <li>Meeting details</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[14px] font-semibold text-[#0A2540]">
                    1.4 Recruitment Information
                  </h3>
                  <p>
                    When you apply for a position at TIS Labs, we may collect:
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5">
                    <li>Resume or curriculum vitae</li>
                    <li>Employment history</li>
                    <li>Educational qualifications</li>
                    <li>Professional certifications</li>
                    <li>Portfolio or LinkedIn profile</li>
                    <li>Contact details</li>
                    <li>Other information relevant to your application</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[14px] font-semibold text-[#0A2540]">
                    1.5 Resource Center Information
                  </h3>
                  <p>
                    When you access or download resources from our Resource
                    Center, we may collect your contact information, company
                    details and information about the resources you access,
                    where applicable.
                  </p>
                </div>
              </section>

              {/* 2 */}
              <section id="how-we-collect" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  2. How We Collect Information
                </h2>
                <p>We may collect information through:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Contact forms</li>
                  <li>Service enquiry forms</li>
                  <li>Appointment booking forms</li>
                  <li>Career applications</li>
                  <li>Resource download forms</li>
                  <li>Newsletter subscriptions, where offered</li>
                  <li>Direct email communications</li>
                  <li>Cookies and website analytics tools</li>
                  <li>Business meetings and interactions</li>
                  <li>Professional networking platforms</li>
                </ul>
              </section>

              {/* 3 */}
              <section id="how-we-use" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  3. How We Use Your Information
                </h2>
                <p>We may use your information to:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Respond to enquiries and business requests</li>
                  <li>Provide information about our services and solutions</li>
                  <li>Schedule and manage business meetings</li>
                  <li>Evaluate and process job applications</li>
                  <li>Share requested articles, case studies and guides</li>
                  <li>Improve website functionality and user experience</li>
                  <li>Understand website traffic and engagement</li>
                  <li>Manage customer and prospect relationships</li>
                  <li>Communicate relevant business updates and offerings</li>
                  <li>Maintain the security of our website and systems</li>
                  <li>Comply with applicable legal and regulatory requirements</li>
                </ul>
              </section>

              {/* 4 */}
              <section id="legal-basis" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  4. Legal Basis for Processing Information
                </h2>
                <p>
                  Where required by applicable data protection laws, we process
                  personal information based on one or more of the following
                  grounds:
                </p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Your consent</li>
                  <li>
                    Performance of a contract or steps taken at your request
                    before entering into a contract
                  </li>
                  <li>Compliance with legal obligations</li>
                  <li>
                    Our legitimate business interests, where permitted by
                    applicable law
                  </li>
                </ul>
                <p>
                  Where processing is based on your consent, you may withdraw
                  that consent at any time.
                </p>
              </section>

              {/* 5 */}
              <section id="cookies" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  5. Cookies and Tracking Technologies
                </h2>
                <p>
                  Our website may use cookies and similar technologies to
                  improve functionality, understand visitor behaviour and
                  enhance the overall browsing experience.
                </p>
                <p>
                  Cookies are small files stored on your device when you visit a
                  website.
                </p>
                <p>We may use the following categories of cookies:</p>

                <div className="space-y-2 pl-1">
                  <div>
                    <h3 className="text-[13.5px] font-semibold text-[#0A2540]">
                      Essential Cookies
                    </h3>
                    <p className="mt-1">
                      Required for the proper functioning, security and
                      navigation of the website.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-semibold text-[#0A2540]">
                      Analytics Cookies
                    </h3>
                    <p className="mt-1">
                      Help us understand how visitors interact with the website
                      and which pages or resources are most useful.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-semibold text-[#0A2540]">
                      Functional Cookies
                    </h3>
                    <p className="mt-1">
                      Help remember user preferences and improve website
                      functionality.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-semibold text-[#0A2540]">
                      Marketing Cookies
                    </h3>
                    <p className="mt-1">
                      May be used to measure the effectiveness of marketing
                      campaigns or deliver relevant communications, where
                      applicable and permitted.
                    </p>
                  </div>
                </div>

                <p>
                  You can manage or disable cookies through your browser
                  settings. Disabling certain cookies may affect website
                  functionality.
                </p>
                <p>
                  Where required by applicable law, we will obtain your consent
                  before using non-essential cookies.
                </p>
              </section>

              {/* 6 */}
              <section id="third-party-services" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  6. Third-Party Services and Integrations
                </h2>
                <p>
                  We may use trusted third-party service providers to support
                  website operations, business communications, analytics,
                  recruitment and service delivery.
                </p>
                <p>These may include:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      WordPress
                    </strong>{" "}
                    – website and Resource Center content management.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      Calendly or HubSpot
                    </strong>{" "}
                    – appointment scheduling and meeting management.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      Google Analytics
                    </strong>{" "}
                    – website traffic and usage analysis.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      Google Workspace
                    </strong>{" "}
                    – email communications, document management and business
                    operations.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      CRM platforms
                    </strong>{" "}
                    – management of customer relationships, enquiries and
                    business opportunities.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      Hosting and security providers
                    </strong>{" "}
                    – website hosting, maintenance and security.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0A2540]">
                      Recruitment platforms
                    </strong>{" "}
                    – processing and management of job applications.
                  </li>
                </ul>
                <p>
                  These providers may process information on our behalf or under
                  their own privacy policies, depending on the nature of the
                  service.
                </p>
                <p>
                  We encourage you to review the privacy policies of third-party
                  platforms when interacting with their services.
                </p>
              </section>

              {/* 7 */}
              <section id="storage-protection" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  7. How We Store and Protect Information
                </h2>
                <p>
                  We implement reasonable technical and organisational measures
                  designed to protect personal information against unauthorised
                  access, alteration, disclosure, loss or destruction.
                </p>
                <p>These measures may include:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Secure website connections using HTTPS</li>
                  <li>Restricted access to business information</li>
                  <li>Authorised access controls</li>
                  <li>Secure cloud infrastructure</li>
                  <li>Regular software and security updates</li>
                  <li>Data backups</li>
                  <li>Internal information security procedures</li>
                  <li>Secure handling of customer and business information</li>
                </ul>
                <p>
                  However, no method of transmission over the internet or
                  electronic storage is completely secure. We cannot guarantee
                  absolute security.
                </p>
              </section>

              {/* 8 */}
              <section id="data-retention" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  8. Data Retention
                </h2>
                <p>
                  We retain personal information only for as long as reasonably
                  necessary to fulfil the purposes for which it was collected,
                  including legal, regulatory, accounting, contractual and
                  business requirements.
                </p>
                <p>
                  Retention periods may vary depending on the nature of the
                  information and applicable legal obligations.
                </p>
                <p>
                  When personal information is no longer required, we will take
                  reasonable steps to securely delete, anonymise or otherwise
                  dispose of it.
                </p>
              </section>

              {/* 9 */}
              <section id="sharing" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  9. Sharing of Information
                </h2>
                <p>
                  We do not sell or rent your personal information to third
                  parties.
                </p>
                <p>We may share information with:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Authorised employees and internal teams</li>
                  <li>Trusted service providers</li>
                  <li>Technology and infrastructure partners</li>
                  <li>Professional advisers</li>
                  <li>
                    Government or regulatory authorities, where legally required
                  </li>
                  <li>
                    Other authorised parties where necessary to fulfil a
                    business request or contractual obligation
                  </li>
                </ul>
                <p>
                  Information will be shared only where reasonably necessary and
                  subject to appropriate confidentiality and security
                  requirements.
                </p>
              </section>

              {/* 10 */}
              <section id="international-transfers" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  10. International Data Transfers
                </h2>
                <p>
                  TIS Labs operates in an international business environment and
                  may work with customers, partners, service providers and teams
                  across different countries.
                </p>
                <p>
                  Your information may therefore be stored or processed outside
                  the country in which it was collected.
                </p>
                <p>
                  Where applicable, we will take appropriate measures to ensure
                  that international transfers comply with relevant data
                  protection requirements.
                </p>
              </section>

              {/* 11 */}
              <section id="privacy-rights" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  11. Your Privacy Rights
                </h2>
                <p>Subject to applicable laws, you may have the right to:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Access your personal information</li>
                  <li>
                    Request correction of inaccurate or incomplete information
                  </li>
                  <li>Request deletion of your personal information</li>
                  <li>Withdraw previously provided consent</li>
                  <li>Request information about how your data is processed</li>
                  <li>Object to certain types of processing</li>
                  <li>Restrict certain processing activities</li>
                  <li>Unsubscribe from marketing communications</li>
                  <li>
                    Nominate another individual to exercise your rights, where
                    applicable
                  </li>
                  <li>Raise a privacy-related grievance</li>
                </ul>
                <p>
                  To exercise any of these rights, please contact us using the
                  details provided below.
                </p>
                <p>
                  We may need to verify your identity before processing certain
                  requests. Some requests may be subject to applicable legal
                  obligations or exceptions.
                </p>
              </section>

              {/* 12 */}
              <section id="marketing" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  12. Marketing Communications
                </h2>
                <p>
                  We may communicate with businesses and individuals regarding
                  our services, industry insights, company updates, events and
                  other relevant information.
                </p>
                <p>
                  Where required, such communications will be based on your
                  consent.
                </p>
                <p>You may opt out of marketing communications at any time by:</p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>Clicking the unsubscribe link included in our emails.</li>
                  <li>
                    Contacting us directly through the email address provided
                    below.
                  </li>
                </ul>
              </section>

              {/* 13 */}
              <section id="recruitment-privacy" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  13. Recruitment Privacy
                </h2>
                <p>
                  Information submitted through our{" "}
                  <Link
                    href="/careers"
                    className="text-[#0284C7] hover:underline"
                  >
                    Careers page
                  </Link>{" "}
                  or other recruitment channels will be used to evaluate
                  applications, communicate with candidates and manage the
                  recruitment process.
                </p>
                <p>
                  Access to candidate information will be limited to authorised
                  personnel and relevant recruitment partners.
                </p>
                <p>
                  Candidate information may also be retained for future
                  employment opportunities where permitted by applicable law.
                </p>
                <p>
                  If you wish to update or delete your application information,
                  you may contact us directly.
                </p>
              </section>

              {/* 14 */}
              <section id="third-party-links" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  14. Third-Party Links
                </h2>
                <p>
                  Our website may contain links to external websites, technology
                  partners, professional networking platforms and other
                  third-party resources.
                </p>
                <p>
                  We are not responsible for the privacy practices, security or
                  content of external websites.
                </p>
                <p>
                  We encourage visitors to review the privacy policies of those
                  websites before providing personal information.
                </p>
              </section>

              {/* 15 */}
              <section id="childrens-privacy" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  15. Children&apos;s Privacy
                </h2>
                <p>
                  Our website and services are intended for professional and
                  business audiences. We do not knowingly collect personal
                  information from individuals below the age of 18 without
                  appropriate authorisation or consent where required by
                  applicable law.
                </p>
                <p>
                  If you believe that personal information belonging to a minor
                  has been collected without appropriate authorisation, please
                  contact us.
                </p>
              </section>

              {/* 16 */}
              <section id="applicable-laws" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  16. Applicable Data Protection Laws
                </h2>
                <p>
                  We aim to handle personal information in accordance with
                  applicable data protection and privacy laws, including, where
                  relevant:
                </p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li>
                    India&apos;s Digital Personal Data Protection Act, 2023 and
                    applicable rules.
                  </li>
                  <li>
                    The UAE&apos;s applicable personal data protection laws.
                  </li>
                  <li>
                    Singapore&apos;s Personal Data Protection Act, where
                    applicable.
                  </li>
                  <li>
                    Other applicable data protection regulations depending on
                    the location of our customers, employees and website
                    visitors.
                  </li>
                </ul>
                <p>
                  The specific rights and obligations applicable to your
                  information may vary depending on the relevant jurisdiction.
                </p>
              </section>

              {/* 17 */}
              <section id="changes" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  17. Changes to This Privacy Policy
                </h2>
                <p>
                  We may update this Privacy Policy periodically to reflect
                  changes in our business operations, website functionality,
                  technology integrations or legal requirements.
                </p>
                <p>
                  Any changes will be published on this page along with the
                  revised effective date.
                </p>
                <p>
                  We encourage you to review this page periodically to remain
                  informed about how we protect your information.
                </p>
              </section>

              {/* 18 */}
              <section id="contact-grievance" className="scroll-mt-24 space-y-2 pt-4 border-t border-[#E2E8F0]">
                <h2 className="font-display text-[16px] font-semibold text-[#0A2540]">
                  18. Contact Us and Grievance Redressal
                </h2>
                <p>
                  If you have any questions, concerns, requests or grievances
                  regarding this Privacy Policy or the processing of your
                  personal information, please contact us:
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
                  <p>
                    <span className="text-[#475569]">Registered Office:</span>{" "}
                    ASO-511, Astra Towers, Action Area IIC, New Town, Kolkata,
                    West Bengal, India – 700161
                  </p>
                </address>

                <p>
                  We will acknowledge and address privacy-related requests in
                  accordance with applicable legal requirements.
                </p>
              </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
