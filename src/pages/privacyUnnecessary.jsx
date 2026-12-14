import React from "react";

export default function PrivacyUnnecessary() {
  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>Unnecessary Privacy Policy</h1>
      <p style={styles.updated}>Last updated: December 13, 2026</p>

      <p style={styles.p}>
        Unnecessary is a game by Btown Labs, LLC where you complete daily
        assignments for the fictional Office of Unnecessary Operations.
        You can play without creating an account. Your employee record stays
        on your device unless you choose to share it.
      </p>

      <Section title="Information stored on your device">
        The app saves your in-game display name, employee number, department,
        and title so you can return to your personnel file. It also saves your
        assignment history, streaks, achievements, form completion records,
        spoon inquiry notices, and preferences. Btown Labs does not receive
        these records.
      </Section>

      <Section title="Usage statistics and advertising">
        Unnecessary does not send gameplay statistics to Btown Labs or use
        third-party analytics, advertising networks, or cross-app tracking.
      </Section>

      <Section title="Daily reminders">
        If you enable daily reminders, the app asks for permission and
        schedules notifications on your device. You can turn them off in
        your device’s notification settings for Unnecessary.
      </Section>

      <Section title="In-app purchases">
        Apple processes optional purchases through the App Store. The app
        checks transaction information supplied by Apple to unlock or restore
        purchases. Btown Labs does not receive your payment card details.
        Apple handles purchase information under its own{" "}
        <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.
      </Section>

      <Section title="Information you choose to share">
        When you share an employee record, the card includes your display
        name, employee number, title, and Unnecessary Units. A shared spoon
        inquiry notice includes your selected answer, the ruling, and the
        signature shown on the notice. You choose the recipient or app
        through your device’s share menu. Btown Labs does not sell personal
        information.
      </Section>

      <Section title="Data retention and deletion">
        To erase your local profile and game progress, open Personnel Options,
        select <strong>Delete All Application Data</strong>, and confirm.
        Deleting the app also removes its local records. Copies may remain
        in device backups or with recipients you shared them with. Deleting
        game data does not erase your App Store purchase history.
      </Section>

      <Section title="Children">
        Children can play without providing contact information. The app
        stores their game records on their device in the same way described
        above.
      </Section>

      <Section title="Changes to this policy">
        If our data practices change, we will update this page and revise
        the date above.
      </Section>

      <Section title="Contact">
        If you have a privacy question, email{" "}
        <a href="mailto:hello@btownlabs.com">hello@btownlabs.com</a>.
        If you write to us, we receive your email address and the information
        you include in your message.
      </Section>
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 style={styles.h2}>{title}</h2>
      <p style={styles.p}>{children}</p>
    </section>
  );
}

const styles = {
  main: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    lineHeight: 1.6,
    color: "#111",
    backgroundColor: "#fff",
  },
  h1: { fontSize: "32px", marginBottom: "10px" },
  h2: {
    fontSize: "22px",
    marginTop: "30px",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
  },
  p: { margin: "12px 0" },
  updated: { color: "#666", fontSize: "14px", margin: "12px 0" },
};
