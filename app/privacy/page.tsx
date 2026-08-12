import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { ConsentButton } from "@/components/site/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Farah collects, why, how long it is kept, and how to get it removed. Written against Indonesia's Personal Data Protection Law.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who is responsible",
    body: (
      <>
        <p>
          {site.legalName} (&ldquo;Farah&rdquo;, &ldquo;we&rdquo;) is the
          data controller (<em>pengendali data pribadi</em>) for this website.
          We are an interior and architectural design studio based in Jakarta,
          Indonesia.
        </p>
        <p>
          This policy is written against Law No. 27 of 2022 on Personal Data
          Protection (<em>Undang-Undang Pelindungan Data Pribadi</em>).
        </p>
        <p>
          For anything in this policy, write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or message us on{" "}
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          . A person reads both, not a ticketing system.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    heading: "What we collect",
    body: (
      <>
        <p>There are exactly two ways we end up with your data.</p>
        <ul>
          <li>
            <strong>You send us an enquiry.</strong> The contact form asks for
            your name, email, and a description of the project. Location,
            property type, discipline, and budget range are optional and you
            can leave them blank. If you message us on WhatsApp instead, we hold
            whatever you send there, including your phone number.
          </li>
          <li>
            <strong>You consent to analytics.</strong> If, and only if, you
            switch analytics on, we record anonymous page-level measurement:
            which pages were viewed, roughly which region from, and what kind
            of device. No cross-site tracking, no advertising profile, no
            fingerprinting.
          </li>
        </ul>
        <p>
          We do not buy contact lists, we do not enrich your details from third
          parties, and we run no advertising pixels.
        </p>
      </>
    ),
  },
  {
    id: "site-visits",
    heading: "Photographs of your home",
    body: (
      <>
        <p>
          Design work means we end up with survey measurements, floor plans, and
          a lot of photographs of the inside of your property. These are used to
          do the work and nothing else.
        </p>
        <p>
          <strong>We never publish images of your project without asking.</strong>{" "}
          Permission is requested separately, in writing, after the work is
          finished, and saying no costs you nothing. Where you agree, we can
          publish without naming you or the neighbourhood if you prefer.
        </p>
      </>
    ),
  },
  {
    id: "why",
    heading: "Why we use it, and on what basis",
    body: (
      <>
        <ul>
          <li>
            <strong>Enquiries</strong> are used to reply to you and, if we go
            ahead, to prepare a proposal. The basis is fulfilling a request you
            made before entering into an agreement.
          </li>
          <li>
            <strong>Project material</strong> (measurements, plans, photographs)
            is used to perform the contract you signed with us.
          </li>
          <li>
            <strong>Analytics</strong> is used to understand which projects
            people actually look at. The basis is your consent, which you gave
            explicitly and can withdraw at any time.
          </li>
          <li>
            <strong>Strictly necessary cookies</strong> keep the site working
            and remember your consent choice. The basis is our legitimate
            interest in operating a functioning website.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: (
      <>
        <p>
          Nothing beyond the strictly necessary runs before you choose. The
          banner is not pre-ticked, rejecting is exactly as easy as accepting,
          and withdrawing consent actively deletes the cookies that category had
          set rather than merely stopping new ones.
        </p>
        <ul>
          <li>
            <strong>Strictly necessary</strong> — <code>farah_consent</code>,
            which stores this choice for 180 days. Cannot be switched off.
          </li>
          <li>
            <strong>Preferences</strong> — remembers interface choices such as
            reduced motion.
          </li>
          <li>
            <strong>Analytics</strong> — Vercel Web Analytics, which is
            cookieless and aggregates at page level.
          </li>
          <li>
            <strong>Marketing</strong> — none are currently in use. The toggle
            exists so that if that ever changes, it is off by default.
          </li>
        </ul>
        <p>
          Change your mind whenever you like:{" "}
          <ConsentButton>open cookie settings</ConsentButton>.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Who else sees it",
    body: (
      <>
        <p>
          This site is hosted by Vercel Inc., which processes request logs on
          our behalf. If you consented to analytics, Vercel Web Analytics
          processes those events.
        </p>
        <p>
          On live projects we share drawings and relevant measurements with the
          contractor, joinery workshop, and consultants working on your build.
          They receive what they need to do the job and nothing more, and they
          are told the material is confidential.
        </p>
        <p>We never sell personal data.</p>
      </>
    ),
  },
  {
    id: "transfers",
    heading: "Where it goes",
    body: (
      <p>
        Our hosting provider operates infrastructure outside Indonesia. Where
        personal data is transferred abroad we rely on the transfer conditions
        in Articles 56 of the Personal Data Protection Law, and we satisfy
        ourselves that the receiving party applies an adequate level of
        protection. Enquiry email is held on servers outside Indonesia on the
        same basis.
      </p>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep it",
    body: (
      <ul>
        <li>
          <strong>Enquiries that go nowhere</strong> — deleted after 24 months.
        </li>
        <li>
          <strong>Project records and accounting documents</strong> — kept for
          10 years after the engagement ends, because Indonesian tax law
          requires it.
        </li>
        <li>
          <strong>Survey photographs and drawings</strong> — kept for the life of
          the project plus 5 years, so we can help if something needs repairing
          or extending. Ask and we will delete them sooner.
        </li>
        <li>
          <strong>Analytics</strong> — aggregated, and retained no longer than
          25 months.
        </li>
        <li>
          <strong>Your consent record</strong> — 180 days, after which we ask
          again.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    heading: "Your rights",
    body: (
      <>
        <p>
          Under the Personal Data Protection Law you can ask us for a copy of
          what we hold, ask us to correct it, ask us to delete it, ask us to
          stop or restrict processing, object to processing, and ask for your
          data in a portable format. You can withdraw consent at any time
          without affecting what happened before.
        </p>
        <p>
          Write to <a href={`mailto:${site.email}`}>{site.email}</a>. We reply
          within 3 × 24 hours as the law requires, and we do not charge for it.
          If you are unhappy with our answer you can complain to the supervisory
          authority for personal data protection in Indonesia.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    body: (
      <p>
        Traffic is served over TLS. Enquiries go directly to our studio mailbox,
        which uses two-factor authentication. Project drawings and photographs
        are held in access-controlled cloud storage limited to the four of us.
        We keep no customer database, no CRM, and no payment card details on
        this site.
      </p>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <p>
        This site is aimed at people commissioning design work. It is not
        directed at children, and we do not knowingly collect data from anyone
        under 18 without verified parental consent.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        If we change anything material, we update the date at the top and reset
        the consent record, so you are asked again rather than quietly opted in.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      index="—"
      title="Privacy Policy"
      intro="Written to be read rather than to be defensible. Nothing beyond the strictly necessary runs until you say so, rejecting is as easy as accepting, and we never publish photographs of your home without asking first."
      updated={site.updated}
      sections={sections}
    />
  );
}
