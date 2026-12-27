import React from "react";

export default function PrivacyFoodLedgerKidney() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>My Food Ledger Kidney Privacy Policy</h1>
      <p style={styles.updated}>Last updated: December 27, 2026</p>

      <p style={styles.p}>
        My Food Ledger Kidney is a food tracking app designed to help users log
        meals and monitor nutrition. This policy explains how the app handles
        your information.
      </p>

      <Section title="Information you enter">
        The foods, meals, recipes, weight entries, goals, kidney profile, and
        lab values you enter are stored on your device. The app does not
        require an account with us, and Btown Labs does not receive or have
        access to this information.
      </Section>

      <Section title="iCloud sync and caregiver sharing">
        If your device is signed in to iCloud, the app also saves this
        information to your private iCloud storage so it stays in sync across
        your devices. If you invite a caregiver, they can see and edit all of
        this synced information, including your kidney profile and lab values,
        until you remove their access. Apple stores this data under your iCloud
        settings, and Btown Labs cannot see it.
      </Section>

      <Section title="Food searches and barcode scans">
        When you search for a food, the app sends the words you search for to
        USDA FoodData Central and Open Food Facts. When you scan a barcode, it
        sends the barcode number to Open Food Facts. These requests do not
        include your name, your food log, or your health information.
      </Section>

      <Section title="Camera and voice search">
        The camera is used only to scan barcodes, and camera images are not
        sent from your device. If you use voice search, Apple turns your speech
        into text, and may process the audio on its servers.
      </Section>

      <Section title="Optional usage data">
        The app asks whether you want to share usage data. Nothing is collected
        unless you agree. If you agree, the app uses Google Analytics for
        Firebase to help us understand which features are used and what needs
        fixing. Google receives the following on our behalf:
      </Section>

      <ul style={styles.ul}>
        <li style={styles.li}>
          Which main screens you open (never the Kidney screen) and which
          features you use, such as search, barcode scanning, or saved meals
        </li>
        <li style={styles.li}>
          Whether a barcode scan or search found a match
        </li>
        <li style={styles.li}>
          Basic technical details, such as device model, iOS version, app
          version, language, and approximate region based on your internet
          address
        </li>
        <li style={styles.li}>
          A random ID for that installation of the app, which is not linked to
          your name or an advertising ID
        </li>
      </ul>

      <p style={styles.p}>
        Usage data never includes the foods you log, your search text, barcodes,
        notes, goals, weight, kidney profile, lab values, or caregiver
        information. We do not use it for advertising, and we do not sell it.
      </p>

      <p style={styles.p}>
        You can turn sharing off at any time in the app under Settings → Share
        Usage Data. This stops collection, clears the analytics data stored on
        your device, and resets the random ID. Google keeps usage data it has
        already received for no more than 14 months, and handles it under the{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
        >
          Google Privacy Policy
        </a>
        .
      </p>

      <Section title="Deleting your information">
        Deleting the app removes the information stored on your device. To remove
        information saved in iCloud, manage your iCloud storage in your
        device's Settings. To ask us about usage data, email us at the address
        below.
      </Section>

      <Section title="Children">
        The app is not directed at children under 13, and we do not knowingly
        collect personal information from them.
      </Section>

      <Section title="Changes to this policy">
        If the app's features or data practices change, we will update this page
        and the date at the top.
      </Section>

      <Footer />
    </main>
  );
}

function Section({ title, children }) {
  return (
    <>
      <h2 style={styles.h2}>{title}</h2>
      <p style={styles.p}>{children}</p>
    </>
  );
}

function Footer() {
  return (
    <>
      <h2 style={styles.h2}>Contact</h2>
      <p style={styles.p}>
        Email <strong>hello@btownlabs.com</strong>
      </p>
    </>
  );
}

const styles = {
  main: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
  },
  h1: { fontSize: "32px" },
  h2: { fontSize: "22px", marginTop: 30 },
  p: { margin: "12px 0" },
  updated: { color: "#666", fontSize: 14 },
  ul: { margin: "12px 0", paddingLeft: "24px" },
  li: { margin: "8px 0" },
};