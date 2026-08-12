import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms covering use of the Farah website: intellectual property, enquiries, liability, and governing law.",
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    heading: "The agreement",
    body: (
      <>
        <p>
          This website is operated by {site.legalName}, based in Jakarta,
          Indonesia. By using it you accept these terms. If you do not accept
          them, please stop using the site.
        </p>
        <p>
          These terms cover the website only. Design and build work is governed
          by a separate signed agreement (<em>surat perjanjian kerja</em>), and
          where the two disagree, that agreement wins.
        </p>
      </>
    ),
  },
  {
    id: "use",
    heading: "How you may use the site",
    body: (
      <>
        <p>
          You are welcome to browse, quote us with attribution, and share links.
          You may not:
        </p>
        <ul>
          <li>
            scrape, mirror, or systematically download the site or its images;
          </li>
          <li>
            use any of it to train a machine-learning model without our written
            permission;
          </li>
          <li>
            reproduce project photography commercially, since it is published
            with the permission of the owners of those homes and that permission
            does not extend to you;
          </li>
          <li>
            reuse our drawings, details, or specifications for a build we are
            not engaged on;
          </li>
          <li>
            attempt to interfere with the site, probe it for vulnerabilities
            without telling us first, or send automated enquiries.
          </li>
        </ul>
        <p>
          If you have found a security issue, we would genuinely like to hear
          about it: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "ip",
    heading: "Intellectual property",
    body: (
      <>
        <p>
          The name Farah Interior Design & Furniture, the wordmark, the written content, and the
          design and code of this site belong to us. Drawings, plans, and
          details remain our copyright under Law No. 28 of 2014 on Copyright
          until the agreement for a given project says otherwise.
        </p>
        <p>
          Photographs of completed projects are published with the property
          owners&rsquo; permission. Nothing on this site transfers any licence
          to you beyond viewing it in a browser.
        </p>
      </>
    ),
  },
  {
    id: "enquiries",
    heading: "Enquiries and unsolicited ideas",
    body: (
      <>
        <p>
          Sending an enquiry does not create a client relationship, and nothing
          on this site is an offer capable of acceptance. We are engaged only
          once both sides have signed an agreement.
        </p>
        <p>
          Please do not send confidential material through the contact form. If
          you send us an unsolicited concept or design, we cannot treat it as
          confidential, and we may already be working on something similar for
          someone else.
        </p>
        <p>
          We aim to reply within two working days. That is an intention, not a
          contractual commitment.
        </p>
      </>
    ),
  },
  {
    id: "accuracy",
    heading: "Fees, availability, and accuracy",
    body: (
      <>
        <p>
          Availability, lead times, and indicative fees change. Figures on this
          site are current at the date shown above, are quoted in Indonesian
          Rupiah, exclude VAT (<em>PPN</em>) and applicable withholding tax, and
          are <strong>not a quotation</strong>. A quotation is a document we
          send you with your name and your property on it, after a survey.
        </p>
        <p>
          Our fees cover design and, where engaged, supervision. Materials,
          joinery, and contractor works are separate and are contracted and paid
          by you directly unless your agreement says otherwise.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    heading: "Third parties and links",
    body: (
      <p>
        Where we link out to a supplier, workshop, or collaborator, we do not
        control what is on the other end and we are not responsible for it.
        Contractors and workshops engaged directly by you are your counterparty,
        not ours, even where we recommended them.
      </p>
    ),
  },
  {
    id: "availability",
    heading: "Availability",
    body: (
      <p>
        We try to keep the site up but we do not promise it will be
        uninterrupted or error-free. We may change, suspend, or withdraw any
        part of it without notice.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Liability",
    body: (
      <>
        <p>
          To the fullest extent Indonesian law allows, we are not liable for
          indirect or consequential loss, loss of profit, or loss of data
          arising from your use of this site. Nothing on this website
          constitutes structural, legal, or permitting advice for your specific
          property.
        </p>
        <p>
          Nothing here limits our liability for death or personal injury caused
          by negligence, for fraud, or for anything else that cannot lawfully be
          limited. If you are a consumer, your rights under Law No. 8 of 1999 on
          Consumer Protection are unaffected.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    heading: "Privacy and cookies",
    body: (
      <p>
        How we handle personal data is set out in the Privacy Policy, which
        forms part of these terms. You can change your cookie choices at any
        time from the link in the footer.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    body: (
      <p>
        We may revise these terms. The version that applies is the one published
        when you used the site, and the date at the top tells you when it last
        changed.
      </p>
    ),
  },
  {
    id: "law",
    heading: "Governing law",
    body: (
      <p>
        These terms are governed by the law of the Republic of Indonesia. Any
        dispute arising from them will be settled amicably first, and failing
        that, submitted to the District Court of South Jakarta (
        <em>Pengadilan Negeri Jakarta Selatan</em>).
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      index="—"
      title="Terms of Use"
      intro="Short, and as close to plain language as this kind of document gets. These terms cover the website. Design and build work runs on a separate signed agreement."
      updated={site.updated}
      sections={sections}
    />
  );
}
