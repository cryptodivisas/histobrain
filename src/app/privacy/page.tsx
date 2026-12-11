import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import ManageConsent from "@/components/ManageConsent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How History Brain handles your data, cookies, and advertising.",
  alternates: { canonical: "/privacy" },
};

const hf = { fontFamily: "var(--font-pixel-heading), monospace" };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 pixel-font">
      <div className="w-full max-w-3xl flex flex-col gap-6">
        <PageHeader />

        <div className="w-full h-1 bg-linear-to-r from-transparent via-[var(--hb-accent)] to-transparent opacity-60" />

        <article className="bg-[var(--hb-panel)] pixel-border p-6 sm:p-8 flex flex-col gap-5 text-[var(--hb-text)]">
          <h1
            className="text-[var(--hb-accent)] text-2xl tracking-widest"
            style={hf}
          >
            &gt; PRIVACY POLICY
          </h1>

          <p className="text-sm text-[var(--hb-muted)] tracking-wider" style={hf}>
            Last updated: November 25, 2026
          </p>

          <Section title="Your Choices">
            <p>
              History Brain treats analytics and advertising cookies as
              opt-in. On your first visit a banner asks whether to{" "}
              <strong>Accept All</strong> or <strong>Reject All</strong>; we
              implement this with Google&apos;s{" "}
              <strong>Consent Mode v2</strong>. When analytics storage is
              denied, Google Analytics may still receive cookieless measurement
              signals.
            </p>
            <p>
              You can change your choice at any time from this page:
            </p>
            <ManageConsent />
          </Section>

          <Section title="The Short Version">
            <p>
              History Brain is a free, browser-based trivia game. We do{" "}
              <strong>not</strong> require an account, we do{" "}
              require an email address to play. Game progress is saved in your
              browser. The analytics, score sharing, and contact features are
              described below.
            </p>
            <p>
              Advertising is currently disabled. If it is enabled in the
              future, third-party ad partners (such as Google AdSense) may use
              technologies in your browser to serve and measure ads — the
              details are below, and you can change your choice at any time.
            </p>
          </Section>

          <Section title="What We Store">
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                Your game progress, achievements, score and settings are saved
                in your browser&apos;s <strong>localStorage</strong>. If you
                share a score, the link includes the score and round details
                needed to display the result.
              </li>
              <li>
                No account, email, or login is required.
              </li>
              <li>
                Brainy matches your messages to game help and public topic
                summaries in your browser. The chat does not send your
                messages to a server or save them after you close it.
              </li>
              <li>
                You can clear game progress via{" "}
                <strong>CFG → Reset Progress</strong> in the app, or by
                clearing your browser&apos;s site data.
              </li>
            </ul>
          </Section>

          <Section title="Cookies">
            <p>
              History Brain itself does <strong>not</strong> set first-party
              cookies for tracking. Our own client-side storage is limited to{" "}
              <code className="text-[var(--hb-accent)]">localStorage</code>,
              which holds game progress, settings, your cookie choice, and
              whether you dismissed a site announcement.
            </p>
            <p>
              Third-party services embedded on the site set their own cookies
              in your browser:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                <strong>Google Analytics 4</strong> sets the{" "}
                <code className="text-[var(--hb-accent)]">_ga</code> and{" "}
                <code className="text-[var(--hb-accent)]">_ga_*</code>{" "}
                cookies to measure aggregated site usage (see the Analytics
                section below).
              </li>
              <li>
                Ad networks (see the Advertising section below) may set their
                own cookies. We do not control those cookies directly.
              </li>
            </ul>
          </Section>

          <Section title="Advertising">
            <p>
              History Brain may display advertising served by{" "}
              <strong>Google AdSense</strong> and its partner networks. When
              ads are active:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                Google, as a third-party vendor, uses cookies to serve ads on
                this site. Google&apos;s use of advertising cookies enables it
                and its partners to serve ads to you based on your visits to
                this site and/or other sites on the Internet.
              </li>
              <li>
                You can opt out of personalized advertising by visiting{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--hb-accent)] underline"
                >
                  Google Ads Settings
                </a>
                .
              </li>
              <li>
                You can opt out of a third-party vendor&apos;s use of cookies
                for personalized advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--hb-accent)] underline"
                >
                  aboutads.info
                </a>
                .
              </li>
              <li>
                For users in the EEA, UK and Switzerland, a consent banner will
                appear before advertising is enabled. We will use a
                Google-certified consent management platform where required,
                in addition to the choices described on this page.
              </li>
              <li>
                Third-party ad servers or ad networks may also use technologies
                like cookies or web beacons and may process IP addresses,
                device information, or other identifiers for ad delivery and
                measurement. See Google&apos;s partner-sites policy below for
                how Google uses this information.
              </li>
            </ul>
          </Section>

          <Section title="Third-Party Content">
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                <strong>Wikimedia</strong> — the quiz serves its image files
                from History Brain. Following an external Wikimedia link takes
                you to a site governed by{" "}
                <a
                  href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--hb-accent)] underline"
                >
                  Wikimedia&apos;s privacy policy
                </a>
                .
              </li>
              <li>
                <strong>Fonts</strong> are self-hosted on our own origin, so no
                data is sent to Google Fonts at runtime.
              </li>
              <li>
                Topic articles can link to external sources. Those sites
                handle visits under their own privacy policies.
              </li>
            </ul>
          </Section>

          <Section title="Analytics">
            <p>
              History Brain uses{" "}
              <strong>Google Analytics 4 (GA4)</strong> to understand how the
              site is used in aggregate — for example, which game modes are
              popular, which topics attract the most visits, and roughly where
              in the world our visitors come from. GA4 is wired with{" "}
              <strong>Google Consent Mode v2</strong> and starts in a
              denied-by-default state; it only switches to full tracking if
              you click <strong>Accept All</strong>.
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                GA4 collects usage data such as pages viewed, session length,
                approximate geographic location, device/browser information,
                and referrer. Google may process IP addresses to derive
                location.
              </li>
              <li>
                We do <strong>not</strong> send account details to GA4. See
                Google&apos;s partner-sites policy for its data handling.
              </li>
              <li>
                You can opt out of Google Analytics across all sites by
                installing the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--hb-accent)] underline"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                .
              </li>
              <li>
                You can also block analytics cookies via your browser settings
                or any privacy extension of your choice.
              </li>
              <li>
                Learn how Google uses information from sites and apps that use
                its services in the{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--hb-accent)] underline"
                >
                  Google partner-sites policy
                </a>
                .
              </li>
            </ul>
          </Section>

          <Section title="Children">
            <p>
              History Brain is a general-audience service for people aged 13
              and over, and is not directed at children under 13. We do not
              knowingly collect personal data from children.
            </p>
          </Section>

          <Section title="Your Rights">
            <p>
              You can manage local game data through your browser and change
              your cookie choice on this page. If you contact us, your email
              and message are available to us so we can respond. Use the
              contact link below for privacy requests.
            </p>
          </Section>

          <Section title="Changes">
            <p>
              The date at the top of this page records the latest policy
              update.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Privacy questions, data requests, or concerns? Please see our{" "}
              <Link href="/contact" className="text-[var(--hb-accent)] underline">
                contact page
              </Link>
              .
            </p>
          </Section>
        </article>

        <SiteFooter />
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h2
        className="text-[var(--hb-accent-2)] text-sm tracking-widest"
        style={hf}
      >
        &gt; {title.toUpperCase()}
      </h2>
      <div className="text-base leading-relaxed">{children}</div>
    </section>
  );
}
