import React from "react";

export default function PrivacyMyGrocery() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>My Grocery - EZscan Privacy Policy</h1>
      <p style={styles.updated}>Last updated: December 5, 2026</p>

      <p style={styles.p}>
        Btown Labs, LLC develops My Grocery - EZscan, an app for creating
        grocery lists, capturing items from text, photos, and speech,
        organizing shopping trips, and looking up food information. This
        policy describes how the app handles information in version 1.12.
      </p>

      <Section title="Information stored on your device">
        <p style={styles.p}>
          Your grocery lists, item details, notes, shopping history,
          recorded prices, food-check history, preferences, and related
          app data are stored locally on your device. Shopping insights
          and running-low suggestions are calculated from that local data.
          Btown Labs does not receive a copy of your grocery lists or
          shopping history.
        </p>
        <p style={styles.p}>
          This version does not provide iCloud list synchronization,
          household invitations, or shared grocery lists. You do not need
          to create a Btown Labs account to use the app.
        </p>
      </Section>

      <Section title="Camera, photos, and list recognition">
        <p style={styles.p}>
          If you choose to scan a list, scan a barcode, or identify food
          using a photo, the app uses the camera or images you select.
          Text recognition for handwritten and printed grocery lists,
          barcode recognition, and food-photo classification run on your
          device using Apple frameworks.
        </p>
        <p style={styles.p}>
          The app does not upload your list images or food photos to Btown
          Labs, Open Food Facts, or USDA for image recognition. Food names
          identified from a photo may be used in an online food-information
          lookup, as described below.
        </p>
      </Section>

      <Section title="Voice entry">
        <p style={styles.p}>
          Voice entry requires your permission to use the microphone and
          Apple speech recognition. The app requests on-device recognition
          when the device and language support it. When on-device recognition
          is unavailable, audio may be sent to Apple for speech recognition.
          Apple processes that information under its own privacy terms.
        </p>
        <p style={styles.p}>
          Recognized text is used to prepare grocery items for your review.
          The app does not send voice recordings to Btown Labs or maintain
          an audio-recording library.
        </p>
      </Section>

      <Section title="Online food lookups">
        <p style={styles.p}>
          Food-information features make requests to Open Food Facts and
          USDA FoodData Central. Depending on the feature you use, requests
          may include a scanned product barcode, a food name, or search
          text. These requests do not include your grocery lists, shopping
          history, or list photos.
        </p>
        <p style={styles.p}>
          As with other internet requests, the receiving service can receive
          technical information such as your IP address and request details.
          Those services may process or retain information under their own
          policies. Their food information may also contain errors or
          omissions.
        </p>
      </Section>

      <Section title="Purchases and Pro access">
        <p style={styles.p}>
          Apple handles monthly subscriptions, annual subscriptions, and
          lifetime purchases through the App Store. Btown Labs does not
          receive your payment-card details.
        </p>
        <p style={styles.p}>
          The app uses Apple StoreKit to verify purchases, restore access,
          and determine whether an original App Store acquisition qualifies
          for complimentary Founding Member access. Verification information
          can include product and transaction identifiers, purchase dates,
          subscription expiration or revocation information, and the
          original app acquisition date and version.
        </p>
        <p style={styles.p}>
          Verified acquisition information is cached in the device Keychain
          to help preserve eligible Founding Member access when temporarily
          offline. The app also stores a local record of free scanning usage
          and whether the Founding Member welcome has been shown. This
          information is not sent to a Btown Labs account or membership server.
        </p>
      </Section>

      <Section title="Advertising and analytics">
        <p style={styles.p}>
          The app does not include third-party advertising or analytics
          SDKs, track you across other companies&apos; apps or websites,
          sell your information, or use your grocery data for targeted
          advertising.
        </p>
        <p style={styles.p}>
          Apple may separately process App Store, purchase, usage, or
          diagnostic information according to your device settings and
          Apple&apos;s privacy policies.
        </p>
      </Section>

      <Section title="Permissions and your choices">
        <p style={styles.p}>
          You can manage camera, microphone, photo, and speech-recognition
          permissions in your device&apos;s Settings. You can continue
          entering groceries manually when you do not grant permissions
          required by optional capture features.
        </p>
        <p style={styles.p}>
          You can edit or delete grocery information using the app&apos;s
          available controls. Removing the app generally removes its local
          app-storage data, but device backups, Keychain records, and
          Apple&apos;s purchase records may remain separately. Your device
          backup settings determine whether local app data is included in
          an Apple backup.
        </p>
        <p style={styles.p}>
          Removing the app does not cancel an App Store subscription.
          Manage or cancel subscriptions through your Apple Account settings.
        </p>
      </Section>

      <Section title="External links and support">
        <p style={styles.p}>
          The app includes links to food-information sources, health
          resources, subscription management, and Btown Labs pages. When
          you open an external website, that website&apos;s privacy policy
          applies.
        </p>
        <p style={styles.p}>
          If you contact Btown Labs for support, we receive the email address
          and any information or attachments you choose to send. We use that
          information to respond and address your request. Please avoid
          sending sensitive medical information or other information that
          is unnecessary for support.
        </p>
      </Section>

      <Section title="Children">
        <p style={styles.p}>
          My Grocery - EZscan is not directed at children under 13.
          Btown Labs does not knowingly collect personal information from
          children under 13. If you believe a child has provided personal
          information to us through a support request, contact us so we can
          address it.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p style={styles.p}>
          We may update this policy when the app or its data practices
          change. The updated policy will be posted on this page with a
          revised date.
        </p>
      </Section>

      <Footer />
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 style={styles.h2}>{title}</h2>
      {children}
    </section>
  );
}

function Footer() {
  return (
    <Section title="Contact">
      <p style={styles.p}>
        Questions about this privacy policy? Contact Btown Labs, LLC at{" "}
        <a style={styles.link} href="mailto:hello@btownlabs.com">
          hello@btownlabs.com
        </a>
        .
      </p>
    </Section>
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
  },
  h1: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  h2: {
    fontSize: "22px",
    marginTop: "30px",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
  },
  p: {
    margin: "12px 0",
  },
  updated: {
    color: "#666",
    fontSize: "14px",
    margin: "12px 0",
  },
  link: {
    color: "#007a5a",
    textDecoration: "underline",
    overflowWrap: "anywhere",
  },
};
