import React from "react";

export default function PrivacyStitchSquare() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>
        Stitch &amp; Square: Quilt Puzzle Privacy Policy
      </h1>

      <p style={styles.updated}>
        Last updated: December 3, 2026
      </p>

      <p style={styles.p}>
        Stitch &amp; Square: Quilt Puzzle ("Stitch &amp; Square") is a
        quilting puzzle game developed by Btown Labs, LLC ("Btown Labs,"
        "we," "us," or "our"). We respect your privacy and believe in
        transparency regarding how information is collected, used,
        stored, and shared.
      </p>

      <p style={styles.p}>
        This Privacy Policy describes the information handled when you
        use Stitch &amp; Square and the privacy choices available to you.
      </p>

      <Section title="Gameplay Data">
        <p style={styles.p}>
          Stitch &amp; Square stores your quilts, scores, run history,
          daily and weekly challenge progress, streaks, Sewing Room
          decorations, and game settings locally on your device to
          support gameplay.
        </p>

        <p style={styles.p}>
          No account is required to play Stitch &amp; Square. Your
          complete saved games, quilt collections, and locally stored
          game progress are not uploaded to Btown Labs servers.
        </p>

        <p style={styles.p}>
          Selected gameplay statistics and interaction events may be
          transmitted to Google Firebase Analytics as described below.
        </p>
      </Section>

      <Section title="Analytics – Google Firebase Analytics">
        <p style={styles.p}>
          Stitch &amp; Square uses Google Firebase Analytics to
          understand how players interact with the game and to improve
          gameplay, accessibility, difficulty balancing, features,
          and overall player experience.
        </p>

        <p style={styles.p}>
          Information collected may include:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            App launches, session frequency, session duration,
            and engagement.
          </li>
          <li style={styles.li}>
            App version, operating system, device characteristics,
            and approximate geographic location.
          </li>
          <li style={styles.li}>
            App-instance identifiers used to measure engagement
            and returning players.
          </li>
          <li style={styles.li}>
            Game modes selected, games started and completed,
            and gameplay outcomes.
          </li>
          <li style={styles.li}>
            Scores, blocks sewn, patterns created, goals completed,
            and in-game rewards earned.
          </li>
          <li style={styles.li}>
            Tutorial interactions, gameplay milestones, and time
            required to complete certain actions.
          </li>
          <li style={styles.li}>
            Game saves, resumed games, replay activity,
            and sharing interactions.
          </li>
          <li style={styles.li}>
            In-app purchase events and advertising interactions.
          </li>
        </ul>

        <p style={styles.p}>
          We use this information to understand which features players
          enjoy, identify areas for improvement, evaluate game
          difficulty, measure player retention, and improve the
          long-term quality of Stitch &amp; Square.
        </p>

        <p style={styles.p}>
          Btown Labs does not intentionally transmit your name,
          email address, payment information, Game Center identity,
          or other directly identifying personal information through
          custom gameplay analytics events.
        </p>

        <p style={styles.p}>
          Analytics information may be associated with an app-instance
          identifier. Analytics collection and storage are subject to
          applicable consent requirements and your privacy choices.
        </p>
      </Section>

      <Section title="Crash Reporting – Firebase Crashlytics">
        <p style={styles.p}>
          Stitch &amp; Square uses Google Firebase Crashlytics to
          identify, investigate, and resolve application crashes
          and technical problems.
        </p>

        <p style={styles.p}>
          Crashlytics may collect information including:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            Application crash reports and technical stack traces.
          </li>
          <li style={styles.li}>
            Device model and operating system version.
          </li>
          <li style={styles.li}>
            Application version and technical configuration.
          </li>
          <li style={styles.li}>
            Installation and session identifiers.
          </li>
          <li style={styles.li}>
            Diagnostic information concerning application
            performance and stability.
          </li>
          <li style={styles.li}>
            Recent application interaction events that help identify
            the circumstances surrounding a crash.
          </li>
        </ul>

        <p style={styles.p}>
          We use this information to improve application reliability,
          diagnose software defects, and provide a more stable
          gameplay experience.
        </p>
      </Section>

      <Section title="Game Center">
        <p style={styles.p}>
          If you choose to sign in to Apple Game Center, your scores
          and achievements are sent to Apple to power leaderboards
          and achievements.
        </p>

        <p style={styles.p}>
          Game Center is optional, and the game is fully playable
          while signed out. Apple handles Game Center data according
          to its own privacy policy.
        </p>

        <p style={styles.p}>
          Learn more:{" "}
          <ExternalLink href="https://www.apple.com/legal/privacy/">
            Apple Privacy Policy
          </ExternalLink>.
        </p>
      </Section>

      <Section title="In-App Purchases">
        <p style={styles.p}>
          Stitch &amp; Square offers a one-time Remove Ads purchase.
          Payments are processed entirely by Apple through
          the App Store.
        </p>

        <p style={styles.p}>
          Btown Labs does not receive or store your payment card
          information or billing details. Purchase and entitlement
          information may be processed to restore purchases,
          provide purchased functionality, and measure application
          performance and monetization.
        </p>
      </Section>

      <Section title="Advertising – Google AdMob">
        <p style={styles.p}>
          Stitch &amp; Square displays advertisements through Google
          AdMob, a third-party advertising service provided by Google,
          including advertisements between runs and optional rewarded
          video advertisements.
        </p>

        <p style={styles.p}>
          The Google Mobile Ads SDK may collect and process
          information including:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            IP addresses and approximate location derived
            from IP addresses.
          </li>
          <li style={styles.li}>
            Device and advertising identifiers.
          </li>
          <li style={styles.li}>
            Advertising impressions, interactions,
            and performance information.
          </li>
          <li style={styles.li}>
            Application usage information.
          </li>
          <li style={styles.li}>
            Crash logs, diagnostic information, and performance data.
          </li>
        </ul>

        <p style={styles.p}>
          This information may be used to deliver advertisements,
          personalize advertisements where permitted, measure
          advertising effectiveness, improve monetization, and
          prevent advertising fraud and abuse.
        </p>

        <p style={styles.p}>
          Google and its advertising partners may process information
          in accordance with applicable privacy requirements, their
          respective privacy policies, and your privacy choices.
        </p>
      </Section>

      <Section title="Integration of Google Analytics and AdMob">
        <p style={styles.p}>
          Stitch &amp; Square's Google Firebase Analytics and AdMob
          services are linked to support integrated analytics
          and advertising reporting.
        </p>

        <p style={styles.p}>
          This integration allows information to be exchanged between
          Google's services for purposes including:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            Measuring advertising revenue and impressions.
          </li>
          <li style={styles.li}>
            Understanding the relationship between gameplay
            engagement and advertising performance.
          </li>
          <li style={styles.li}>
            Evaluating player retention and application monetization.
          </li>
          <li style={styles.li}>
            Improving application features and advertising
            effectiveness.
          </li>
        </ul>

        <p style={styles.p}>
          The processing and use of this information are subject to
          applicable consent settings, platform permissions,
          and Google's applicable terms and privacy policies.
        </p>
      </Section>

      <Section title="Personalized Advertising and Your Choices">
        <p style={styles.p}>
          Depending on your device settings, consent, and applicable
          law, advertising may be personalized, non-personalized,
          or otherwise restricted.
        </p>

        <p style={styles.p}>
          Stitch &amp; Square uses Google's User Messaging Platform
          to present applicable regional privacy messages and manage
          privacy preferences.
        </p>

        <p style={styles.p}>
          Where required, you may be presented with choices concerning
          the collection, storage, sharing, and use of information
          for advertising and analytics purposes.
        </p>

        <p style={styles.p}>
          Stitch &amp; Square also uses Apple's App Tracking
          Transparency framework to request permission for
          advertising-related tracking where applicable. You may
          decline this permission without losing access to the core
          gameplay experience.
        </p>

        <p style={styles.p}>
          You can manage your tracking permissions through your
          device's Settings under{" "}
          <strong>Privacy &amp; Security &rarr; Tracking</strong>.
        </p>

        <p style={styles.p}>
          Where available, you can review or change your regional
          privacy preferences by opening{" "}
          <strong>Settings &rarr; Privacy Choices</strong>{" "}
          within Stitch &amp; Square.
        </p>

        <p style={styles.p}>
          Declining personalized advertising or tracking does not
          necessarily eliminate advertising. You may continue to
          receive non-personalized or otherwise restricted
          advertisements.
        </p>
      </Section>

      <Section title="European Privacy Rights">
        <p style={styles.p}>
          If you are located in the European Economic Area,
          United Kingdom, or Switzerland, applicable privacy laws
          may provide additional rights concerning your personal
          information.
        </p>

        <p style={styles.p}>
          Where consent is required for advertising or analytics
          processing, we use Google's consent management platform
          to obtain and manage applicable consent choices.
        </p>

        <p style={styles.p}>
          You may be presented with options to consent, decline
          consent, or manage individual privacy preferences. You may
          also withdraw or modify your consent through{" "}
          <strong>Settings &rarr; Privacy Choices</strong>{" "}
          within the game, where available.
        </p>

        <p style={styles.p}>
          Depending on applicable law, information may also be
          processed for legitimate interests, including application
          security, technical reliability, fraud prevention,
          and improving application functionality.
        </p>

        <p style={styles.p}>
          Depending on applicable law, you may have the right to:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            Access personal information associated with your use
            of the application.
          </li>
          <li style={styles.li}>
            Request correction or deletion of personal information.
          </li>
          <li style={styles.li}>
            Restrict or object to certain processing activities.
          </li>
          <li style={styles.li}>
            Withdraw consent where processing is based on consent.
          </li>
          <li style={styles.li}>
            Request data portability.
          </li>
          <li style={styles.li}>
            Lodge a complaint with an applicable data protection
            authority.
          </li>
        </ul>

        <p style={styles.p}>
          To exercise applicable rights, contact us using the
          information below.
        </p>
      </Section>

      <Section title="United States Privacy Rights">
        <p style={styles.p}>
          Depending on your state of residence, applicable privacy
          laws may provide rights concerning the collection, use,
          disclosure, sale, or sharing of personal information.
        </p>

        <p style={styles.p}>
          Stitch &amp; Square provides privacy choices through
          Google's User Messaging Platform for applicable US users.
        </p>

        <p style={styles.p}>
          Where available, you can opt out of the sale or sharing of
          personal information for applicable advertising purposes
          by opening{" "}
          <strong>Settings &rarr; Privacy Choices</strong>{" "}
          and selecting the appropriate privacy preference.
        </p>

        <p style={styles.p}>
          Although Btown Labs does not directly sell personal
          information for monetary payment, certain advertising-related
          disclosures or processing activities may constitute a sale,
          sharing, or targeted advertising under applicable
          privacy laws.
        </p>

        <p style={styles.p}>
          Depending on applicable law, you may also have the
          right to:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            Request access to personal information.
          </li>
          <li style={styles.li}>
            Request correction of inaccurate personal information.
          </li>
          <li style={styles.li}>
            Request deletion of personal information.
          </li>
          <li style={styles.li}>
            Opt out of applicable sales, sharing,
            or targeted advertising.
          </li>
          <li style={styles.li}>
            Exercise applicable privacy rights without unlawful
            discrimination.
          </li>
        </ul>

        <p style={styles.p}>
          Privacy requests may be submitted using the contact
          information below.
        </p>
      </Section>

      <Section title="Third-Party Data Practices">
        <p style={styles.p}>
          Stitch &amp; Square integrates services provided by Google
          and Apple for analytics, diagnostics, advertising,
          purchases, and optional Game Center functionality.
        </p>

        <p style={styles.p}>
          Additional information about these services and their
          data practices is available at:
        </p>

        <ul style={styles.ul}>
          <li style={styles.li}>
            <ExternalLink href="https://policies.google.com/privacy">
              Google Privacy Policy
            </ExternalLink>
          </li>

          <li style={styles.li}>
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from apps and sites
              that use its services
            </ExternalLink>
          </li>

          <li style={styles.li}>
            <ExternalLink href="https://firebase.google.com/support/privacy">
              Privacy and Security in Firebase
            </ExternalLink>
          </li>

          <li style={styles.li}>
            <ExternalLink href="https://policies.google.com/technologies/ads">
              Google Advertising Privacy Information
            </ExternalLink>
          </li>

          <li style={styles.li}>
            <ExternalLink href="https://www.apple.com/legal/privacy/">
              Apple Privacy Policy
            </ExternalLink>
          </li>
        </ul>
      </Section>

      <Section title="Data Sharing">
        <p style={styles.p}>
          Btown Labs does not directly sell personal information
          for monetary payment.
        </p>

        <p style={styles.p}>
          Information may be processed by Google and Apple as
          necessary to provide the services described in this
          Privacy Policy, including analytics, crash reporting,
          advertising, purchases, and Game Center functionality.
        </p>

        <p style={styles.p}>
          Advertising-related information may also be processed by
          Google's advertising partners, subject to applicable law
          and your privacy choices.
        </p>

        <p style={styles.p}>
          Information may be disclosed when required by law or
          when reasonably necessary to protect legal rights,
          prevent fraud, address security issues, or comply
          with legal obligations.
        </p>
      </Section>

      <Section title="International Data Processing">
        <p style={styles.p}>
          Btown Labs is based in the United States. Information
          processed through our third-party service providers
          may be transferred to, stored in, or processed in the
          United States or other countries where those providers
          operate.
        </p>

        <p style={styles.p}>
          Where applicable, international data transfers are
          subject to the safeguards and requirements established
          under applicable privacy laws.
        </p>
      </Section>

      <Section title="Data Retention and Deletion">
        <p style={styles.p}>
          Locally stored game data can generally be removed by
          deleting Stitch &amp; Square from your device, subject
          to device backups and information maintained independently
          by Apple services.
        </p>

        <p style={styles.p}>
          Analytics information is retained according to the
          configured Google Analytics retention settings and
          applicable service policies.
        </p>

        <p style={styles.p}>
          Crash reports and related diagnostic information are
          retained according to Firebase Crashlytics retention
          policies.
        </p>

        <p style={styles.p}>
          Advertising-related information is retained according
          to Google's applicable data retention policies and
          legal obligations.
        </p>

        <p style={styles.p}>
          Deleting Stitch &amp; Square does not necessarily delete
          information previously transmitted to third-party services.
        </p>

        <p style={styles.p}>
          You may contact Btown Labs to request deletion of
          information associated with your use of Stitch &amp;
          Square. Because the game does not require a Btown Labs
          account, identifying information associated with a
          particular installation may require additional details.
          We will respond to applicable requests subject to
          technical limitations and legal requirements.
        </p>
      </Section>

      <Section title="Data Security">
        <p style={styles.p}>
          We use reasonable technical and organizational measures
          intended to protect information processed in connection
          with Stitch &amp; Square.
        </p>

        <p style={styles.p}>
          However, no method of electronic storage or transmission
          can be guaranteed to be completely secure.
        </p>
      </Section>

      <Section title="Children's Privacy">
        <p style={styles.p}>
          Stitch &amp; Square does not knowingly request personal
          information directly from children.
        </p>

        <p style={styles.p}>
          Advertising and analytics services may process limited
          device and usage information as described in this
          Privacy Policy. Such processing is subject to applicable
          children's privacy requirements.
        </p>

        <p style={styles.p}>
          If you are a parent or guardian and believe a child
          has provided personal information inappropriately,
          please contact us so that we can investigate and
          take appropriate action.
        </p>
      </Section>

      <Section title="Changes to This Policy">
        <p style={styles.p}>
          We may update this Privacy Policy to reflect changes
          to Stitch &amp; Square, its features, third-party
          services, data practices, or applicable legal
          requirements.
        </p>

        <p style={styles.p}>
          Updates will be published on this page with a revised
          "Last updated" date.
        </p>
      </Section>

      <Footer />
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.h2}>{title}</h2>
      {children}
    </section>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={styles.link}
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <section style={styles.section}>
      <h2 style={styles.h2}>Contact</h2>

      <p style={styles.p}>
        If you have questions about this Privacy Policy,
        our data practices, or wish to exercise applicable
        privacy rights, please contact:
      </p>

      <p style={styles.p}>
        <strong>Btown Labs, LLC</strong>
      </p>

      <p style={styles.p}>
        Email:{" "}
        <a
          href="mailto:hello@btownlabs.com"
          style={styles.link}
        >
          hello@btownlabs.com
        </a>
      </p>

      <p style={styles.p}>
        Website:{" "}
        <ExternalLink href="https://btownlabs.com">
          https://btownlabs.com
        </ExternalLink>
      </p>
    </section>
  );
}

const styles = {
  main: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    lineHeight: 1.6,
    color: "#111",
    backgroundColor: "#fff",
    boxSizing: "border-box",
    overflowWrap: "break-word",
  },

  h1: {
    fontSize: "32px",
    marginBottom: "10px",
    lineHeight: 1.25,
  },

  h2: {
    fontSize: "22px",
    marginTop: "30px",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
    lineHeight: 1.4,
  },

  section: {
    marginBottom: "20px",
  },

  p: {
    margin: "12px 0",
  },

  ul: {
    margin: "12px 0",
    paddingLeft: "26px",
  },

  li: {
    marginBottom: "8px",
    paddingLeft: "2px",
  },

  link: {
    color: "#1769aa",
    textDecoration: "underline",
  },

  updated: {
    color: "#666",
    fontSize: "14px",
    margin: "12px 0",
  },
};
