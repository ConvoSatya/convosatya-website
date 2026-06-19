import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy — ConvoSatya",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" lastUpdated="June 19, 2026">
      <p>
        This Cookie Policy explains how ConvoSatya uses cookies and similar
        technologies. It works alongside our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>1. What cookies are</h2>
      <p>
        Cookies are small text files stored on your device by your browser. They
        let a website remember information between requests — for example, to keep
        you signed in.
      </p>

      <h2>2. The cookies we use</h2>
      <p>
        ConvoSatya uses <strong>strictly necessary cookies only</strong>. We do not
        use advertising cookies or third-party analytics/tracking cookies. The
        cookies below are required to sign you in and to complete the
        authentication and Google Drive connection flows.
      </p>

      <table>
        <thead>
          <tr>
            <th>Cookie</th>
            <th>Purpose</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>demo_username</td>
            <td>
              Keeps you signed in to your account (your session). HttpOnly.
            </td>
            <td>~6 hours</td>
          </tr>
          <tr>
            <td>g_oauth_state</td>
            <td>
              Protects the Google sign-in flow against cross-site request forgery.
            </td>
            <td>~10 minutes</td>
          </tr>
          <tr>
            <td>g_oauth_next</td>
            <td>Remembers where to return you after Google sign-in.</td>
            <td>~10 minutes</td>
          </tr>
          <tr>
            <td>g_pending / g_suggested</td>
            <td>
              Carries your verified Google identity and a suggested username to the
              &ldquo;choose a username&rdquo; step for new accounts.
            </td>
            <td>Short-lived (sign-up only)</td>
          </tr>
          <tr>
            <td>drive_return</td>
            <td>
              Remembers where to return you after connecting Google Drive.
            </td>
            <td>~10 minutes</td>
          </tr>
        </tbody>
      </table>

      <h2>3. Managing cookies</h2>
      <p>
        You can control or delete cookies through your browser settings. Because
        the cookies above are strictly necessary, blocking them will prevent you
        from signing in or using core features of the Services. We do not currently
        set any non-essential cookies, so there is no separate consent banner.
      </p>

      <h2>4. Changes to this policy</h2>
      <p>
        We may update this Cookie Policy as the Services evolve. If we ever
        introduce non-essential cookies, we will update this page and request
        consent where required.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions? Email{" "}
        <a href="mailto:yogananda@convosatya.com">yogananda@convosatya.com</a>.
      </p>
    </LegalPage>
  );
}