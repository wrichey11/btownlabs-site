
import React from "react";

export default function PrivacyRecallarium() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>Recallarium Privacy Policy</h1>

      <p style={styles.updated}>Last updated: December 27, 2026</p>

      <p style={styles.p}>
        Recallarium is an iPhone game that teaches the memory palace
        technique, developed by Btown Labs, LLC. It works entirely on your
        device.
      </p>

      <Section title="Data we collect">
        None. Recallarium has no accounts, no ads, no analytics, and no
        tracking, and it does not send your information to us or to anyone
        else.
      </Section>

      <Section title="Data stored on your device">
        The game saves your progress on your iPhone so you can pick up where
        you left off. This includes the lists, places, and scenes you write,
        your answers and scores, the dates and times you play, and your
        settings. We cannot see any of it. If you back up your iPhone, your
        backup may include it, and Apple's privacy policy covers that backup.
      </Section>

      <Section title="Reminders">
        If you turn on reminders, your iPhone schedules them itself. You can
        turn them off at any time in Recallarium's settings or in the iPhone
        Settings app.
      </Section>

      <Section title="Data Apple may share with us">
        If you have chosen to share analytics with app developers in your
        iPhone settings, Apple may send us crash reports and usage totals.
        These do not identify you. You can turn this off in the Settings app
        under Privacy &amp; Security, then Analytics &amp; Improvements.
      </Section>

      <Section title="Emailing us">
        If you email us, we receive your email address and whatever you write,
        and we use them only to reply. Ask us at any time and we will delete
        your messages.
      </Section>

      <Section title="Retention and deletion">
        Your data stays on your device until you remove it. To erase it, use
        “Reset everything” in Recallarium's settings, or delete the app.
        Copies in your device backups are managed through Apple.
      </Section>

      <Section title="Children">
        Recallarium does not collect personal information from anyone,
        including children.
      </Section>

      <Section title="Changes to this policy">
        We may update this privacy policy if Recallarium's features or data
        practices change. Any updates will be published on this page.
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
        Questions about this privacy policy? Email us at{" "}
        <strong>hello@btownlabs.com</strong>.
      </p>
    </>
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
};
