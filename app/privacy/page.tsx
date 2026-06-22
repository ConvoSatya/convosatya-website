import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — ConvoSatya",
};

const sections = [
  { id: "who-we-are", label: "Who we are" },
  { id: "information-we-collect", label: "The information we collect" },
  { id: "how-we-use-information", label: "How we use your information" },
  { id: "google-user-data", label: "Google user data" },
  { id: "ai-providers", label: "AI providers and how your content is analyzed" },
  { id: "where-processed-stored", label: "Where your information is processed and stored" },
  { id: "how-long-we-keep", label: "How long we keep your information" },
  { id: "your-rights", label: "Your rights and choices" },
  { id: "sharing-and-selling", label: "Sharing and selling of information" },
  { id: "security", label: "Security" },
  { id: "international-transfers", label: "International data transfers" },
  { id: "age-requirement", label: "Age requirement" },
  { id: "changes-and-contact", label: "Changes to this policy and how to contact us" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="June 21, 2026"
      sections={sections}
    >
      <p>
        Effective date: <strong>June 21, 2026</strong>
      </p>
      <p>
        ConvoSatya (&ldquo;ConvoSatya,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;
        or &ldquo;our&rdquo;) is a scam and fraud detection service operated by
        ConvoSatya LLC. This Privacy Policy explains what personal information we
        collect, how we use it, who we share it with, and the choices and rights
        you have.
      </p>

      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        ConvoSatya is operated by ConvoSatya LLC. If you have any questions about
        this policy or your data, you can reach us at:
      </p>
      <p>
        ConvoSatya LLC
        <br />
        Email:{" "}
        <a href="mailto:support@convosatya.com">support@convosatya.com</a>
      </p>
      <p>
        For the purposes of the EU/UK General Data Protection Regulation (GDPR),
        ConvoSatya LLC is the &ldquo;data controller&rdquo; of your personal
        information — meaning we are the party responsible for how your data is
        handled.
      </p>

      <h2 id="information-we-collect">2. The information we collect</h2>
      <p>
        We collect only the information we need to provide scam and fraud
        detection.
      </p>
      <p>
        <strong>Account and identity information (from Google Sign-In).</strong>{" "}
        When you sign in with Google, we receive your primary Google Account email
        address and basic profile information (such as your name and profile
        picture). We use this to create and manage your account.
      </p>
      <p>
        <strong>Files and content you choose to analyze.</strong> ConvoSatya uses
        Google&rsquo;s <code>drive.file</code> permission, which means we can only
        access the specific Google Drive files that you select or open with
        ConvoSatya. We do not have access to your entire Google Drive, and we
        cannot see files you do not choose to share with us. You may also provide
        conversations, messages, or documents directly to ConvoSatya for analysis.
      </p>
      <p>
        <strong>Usage and technical information.</strong> Like most online
        services, we automatically collect limited technical information when you
        use ConvoSatya, such as log data, device and browser information, and
        general usage activity. This helps us operate, secure, and improve the
        service. See our <Link href="/cookies">Cookie Policy</Link> for details on
        cookies and similar technologies.
      </p>

      <h2 id="how-we-use-information">3. How we use your information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>
          Provide the core service — running our analysis engine, FAUST, to
          identify scam indicators, manipulation patterns, and potential fraud
          risks in the files and content you submit;
        </li>
        <li>Create, manage, and secure your account;</li>
        <li>Operate, maintain, troubleshoot, and improve ConvoSatya;</li>
        <li>Protect against fraud, abuse, and security threats; and</li>
        <li>Comply with our legal obligations.</li>
      </ul>
      <p>
        We do not use your files or content for advertising, and we do not sell
        your personal information (see Section 9).
      </p>

      <h2 id="google-user-data">4. Google user data</h2>
      <p>
        Because ConvoSatya connects to your Google Account, this section explains
        exactly how we handle data we receive through Google APIs.
      </p>
      <ul>
        <li>
          <strong>What we access:</strong> your Google email address, basic profile
          information, and only the specific Google Drive files you select using the{" "}
          <code>drive.file</code> permission.
        </li>
        <li>
          <strong>What we do with it:</strong> we read the content of the files you
          select so that FAUST can analyze them for scams and fraud. We use this
          data only to provide the features you request.
        </li>
        <li>
          <strong>What we do not do:</strong> we do not access your full Google
          Drive, we do not use Google data for advertising, and we do not sell it.
        </li>
      </ul>
      <p>
        ConvoSatya&rsquo;s use and transfer of information received from Google
        APIs to any other application will adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>
        You can revoke ConvoSatya&rsquo;s access to your Google Account at any time
        through your Google Account settings at{" "}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://myaccount.google.com/permissions
        </a>
        .
      </p>

      <h2 id="ai-providers">5. AI providers and how your content is analyzed</h2>
      <p>
        ConvoSatya analyzes your content using third-party artificial intelligence
        (&ldquo;AI&rdquo;) providers. You choose which AI provider is used for your
        analysis (for example, OpenAI, Anthropic, or Google).
      </p>
      <p>
        When you select a provider, the content you submit for analysis may be
        transmitted to that provider so it can perform the analysis. That provider
        processes the content under its own terms of service and privacy policy,
        which govern how it handles the data it receives. We encourage you to
        review the privacy policy of the provider you choose. If you do not want
        your content sent to a particular provider, do not select that provider.
      </p>

      <h2 id="where-processed-stored">6. Where your information is processed and stored</h2>
      <p>
        ConvoSatya is hosted on cloud infrastructure provided by Amazon Web
        Services (AWS). Your information, including the files and content you submit, may be processed and stored on AWS servers in the United States, primarily in the AWS US East (N. Virginia) Region, also known as us-east-1. Content you choose to send to an AI provider is
        processed by that provider on its own infrastructure.
      </p>

      <h2 id="how-long-we-keep">7. How long we keep your information</h2>
        <p>
          We keep your personal information only for as long as necessary to provide
          the service, maintain your account, comply with legal obligations, resolve
          disputes, and enforce our agreements.
        </p>
        <p>
          Account information is retained for as long as your account remains active.
          If you delete your account or request deletion, we will delete or de-identify
          your account information within 30 days, unless we are required to keep
          certain information for legal, security, fraud-prevention, accounting, or
          compliance purposes.
        </p>
        <p>
          Files, messages, conversations, and other content you submit for analysis are
          retained only for as long as needed to provide the requested analysis and
          related service features. Where content is stored in your connected Google
          Drive, it remains under your control and can be deleted by you from Google
          Drive or disconnected from ConvoSatya. Temporary processing copies, logs, or
          cached data associated with analysis may be retained for up to 30 days for
          security, troubleshooting, abuse prevention, and service improvement, unless
          a longer period is required by law.
        </p>
        <p>
          Security, audit, and system logs may be retained for up to 90 days, unless a
          longer retention period is necessary to investigate abuse, protect the
          Services, comply with legal obligations, or resolve disputes.
        </p>
        <p>
          You may request deletion of your personal information at any time by emailing
          support@convosatya.com. We will respond to deletion requests within the
          timeframes required by applicable law.
        </p>

      <h2 id="your-rights">8. Your rights and choices</h2>
      <p>You are in control of your data. At any time you can:</p>
      <ul>
        <li>Delete your content directly within ConvoSatya;</li>
        <li>
          Request deletion of your data by emailing{" "}
          <a href="mailto:support@convosatya.com">support@convosatya.com</a>;
        </li>
        <li>Revoke Google Drive access through your Google Account settings.</li>
      </ul>
      <p>Depending on where you live, you may also have additional legal rights:</p>
      <ul>
        <li>
          If you are in the European Economic Area (EEA) or the United Kingdom, you
          have the right to access, correct, delete, restrict, or object to our
          processing of your personal data; the right to data portability; and the
          right to withdraw consent at any time. You also have the right to lodge a
          complaint with your local data protection authority.
        </li>
        <li>
          If you are in California or another US state with a privacy law, you have
          the right to know what personal information we collect, to request its
          deletion, to correct it, and not to be discriminated against for
          exercising your rights. We do not sell your personal information.
        </li>
      </ul>
      <p>
        To exercise any of these rights, email us at{" "}
        <a href="mailto:support@convosatya.com">support@convosatya.com</a>. We
        will respond within the timeframes required by applicable law.
      </p>

      <h2 id="sharing-and-selling">9. Sharing and selling of information</h2>
      <p>
        We do not sell your personal information, and we do not share it for
        cross-context behavioral advertising.
      </p>
      <p>We share information only in these limited situations:</p>
      <ul>
        <li>
          <strong>Service providers</strong> — with infrastructure providers such
          as AWS that host the service on our behalf;
        </li>
        <li>
          <strong>AI providers</strong> — with the AI provider you select to
          perform your analysis (see Section 5);
        </li>
        <li>
          <strong>Legal reasons</strong> — if required by law, regulation, or legal
          process, or to protect the rights, safety, and security of ConvoSatya,
          our users, or others;
        </li>
        <li>
          <strong>Business transfers</strong> — in connection with a merger,
          acquisition, or sale of assets, in which case we will notify you.
        </li>
      </ul>

      <h2 id="security">10. Security</h2>
        <p>
          We take the security of your information seriously and use reasonable
          technical and organizational measures designed to protect it. These measures
          include HTTPS encryption in transit, access controls, restricted administrative
          access, AWS-hosted infrastructure, secure storage of backend secrets through
          AWS Systems Manager Parameter Store, and IAM-based access controls for AWS
          services.
        </p>
        <p>
          Our production backend is hosted on AWS, and database access is restricted so
          that the backend service can connect to the database through controlled
          network security rules. Where applicable, we use cloud-provider security
          features such as encrypted storage, private service access, logging, and
          limited-permission roles to reduce unnecessary exposure of user data.
        </p>
        <p>
          However, no method of transmission over the internet or method of electronic
          storage is completely secure. While we work to protect your information, we
          cannot guarantee absolute security.
        </p>

      <h2 id="international-transfers">11. International data transfers</h2>
      <p>
        ConvoSatya is operated from the United States, and your information may be
        transferred to, stored, and processed in the United States and other
        countries where we or our service providers operate. If you are located in
        the EEA or the UK, we rely on appropriate safeguards, such as the European
        Commission&rsquo;s Standard Contractual Clauses, when transferring your
        personal data internationally. By using ConvoSatya, you understand that
        your information may be processed in the United States.
      </p>

      <h2 id="age-requirement">12. Age requirement</h2>
      <p>
        ConvoSatya is intended only for users who are{" "}
        <strong>18 years of age or older</strong>. We do not knowingly collect
        personal information from anyone under 18. If you believe a person under 18
        has provided us with personal information, please contact us at{" "}
        <a href="mailto:support@convosatya.com">support@convosatya.com</a> and
        we will delete it.
      </p>

      <h2 id="changes-and-contact">13. Changes to this policy and how to contact us</h2>
      <p>
        We may update this Privacy Policy from time to time. When we make material
        changes, we will update the &ldquo;Last updated&rdquo; date above and,
        where appropriate, notify you. Your continued use of ConvoSatya after
        changes take effect means you accept the updated policy.
      </p>
      <p>Questions, requests, or concerns:</p>
      <p>
        ConvoSatya LLC
        <br />
        Email:{" "}
        <a href="mailto:support@convosatya.com">support@convosatya.com</a>
      </p>
    </LegalPage>
  );
}
