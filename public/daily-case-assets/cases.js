/*
 * The Daily Case: authored case data.
 *
 * Adding a case is a content change: append an object to this list. The player (app.js) reads
 * nothing else. Write the decision, decisive evidence and reveal first, then the opening scene.
 *
 * Fields
 *   id                  URL slug: /daily-case/<id>. Never change it after release (saved progress uses it).
 *   title               Case name.
 *   headline            One-line dilemma shown in bold at the top of the case.
 *   teaser              Short preview for the case list and the "next case" card.
 *   opening             Scene, as a string or a list of paragraphs.
 *   decisionPrompt      The question above the choices.
 *   evidence[]          { id, label, kind, summary?, body }
 *                         kind: receipt | account | message | email | web (picks the icon)
 *                         body: a string, or a list of blocks:
 *                           "text"                             paragraph
 *                           { heading: "text" }                small heading
 *                           { rows: [{ label, value, total? }] } label/value table (total = bold last line)
 *                           { chat: [{ from: "them"|"you", name?, time?, text }] }
 *                           { note: "text" }                   small print
 *                         **bold** works in any text.
 *   choices[]           { id, label, feedback }  feedback is specific to that choice.
 *   bestChoiceId        The strongest action.
 *   decisiveEvidenceIds Evidence that explains the best action (shown on the reveal, opened or not).
 *   whyDecisive         One or two sentences on why that evidence settles it.
 *   outcome             What happened.
 *   takeaway            What to remember.
 *   editorialSources[]  { title, url, note? } for real-world claims. Not shown to players.
 */
window.DAILY_CASES = [
  {
    id: "buyer-almost-here",
    title: "The Buyer Is Almost Here",
    headline: "The buyer is five minutes away. They say they’ve paid. Your payment app shows nothing.",
    teaser: "A buyer says they paid for your couch. Your app shows nothing. Do you hand it over?",
    opening: [
      "You listed your old couch for $350. A buyer named Jordan agreed to your price within the hour and is driving over now with a friend and a pickup truck.",
      "Jordan just texted you a screenshot of the payment. You open your payment app. No new money."
    ],
    decisionPrompt: "Jordan is pulling into your driveway. What do you do?",
    evidence: [
      {
        id: "receipt",
        label: "Jordan’s payment screenshot",
        kind: "receipt",
        summary: "The image Jordan texted you",
        body: [
          { heading: "Payment sent" },
          { rows: [
            { label: "Amount", value: "$350.00" },
            { label: "To", value: "You (@your-handle)" },
            { label: "Note", value: "couch 🛋️" },
            { label: "Date", value: "Today, 2:41 PM" },
            { label: "Status", value: "Sent ✓" }
          ] }
        ]
      },
      {
        id: "account",
        label: "Your account activity",
        kind: "account",
        summary: "In the payment app on your own phone",
        body: [
          "You open your payment app yourself, from your home screen.",
          { rows: [
            { label: "Balance", value: "$12.40" },
            { label: "Pending incoming", value: "None" }
          ] },
          { heading: "Recent activity" },
          { rows: [
            { label: "Today", value: "No activity" },
            { label: "Yesterday", value: "+$18.00 from Sam · “pizza 🍕”" },
            { label: "Monday", value: "−$42.00 to City Power" }
          ] },
          { note: "From the app’s help page: “Money sent to you shows up in your activity right away, even while it’s still pending.”" }
        ]
      },
      {
        id: "chat",
        label: "Your conversation with Jordan",
        kind: "message",
        summary: "Today’s messages",
        body: [
          { chat: [
            { from: "them", name: "Jordan", time: "11:52 AM", text: "Hi! Is the couch still available?" },
            { from: "you", text: "Yes! $350, pickup only." },
            { from: "them", name: "Jordan", text: "I’ll take it. Can I pay now so you don’t sell it to someone else?" },
            { from: "you", text: "Sure, or you can pay when you get here." },
            { from: "them", name: "Jordan", time: "2:41 PM", text: "Just sent it! Screenshot attached 👍" },
            { from: "them", name: "Jordan", time: "2:44 PM", text: "My bank says it can take a few minutes to show up on your end." },
            { from: "them", name: "Jordan", time: "2:58 PM", text: "Here now! My friend can only help for a few minutes, can we load it up?" }
          ] }
        ]
      }
    ],
    choices: [
      {
        id: "hand-over",
        label: "Hand over the couch. The screenshot shows the payment was sent.",
        feedback: "It’s a reasonable instinct. The screenshot has your handle, the right amount and a checkmark, and Jordan has been friendly and quick. But a screenshot is a picture the buyer controls. It can be edited, made from a template, or show a payment that went somewhere else. Your own account is the only record of what you received, and it shows nothing. Once the couch is in the truck, you can’t take it back."
      },
      {
        id: "wait",
        label: "Tell Jordan you’ll help load it as soon as the payment shows up in your app.",
        feedback: "This is the strongest move. You don’t have to decide whether Jordan is honest. You only have to go by what your own account shows. If the payment is real and just slow, Jordan waits a few minutes. If it isn’t, you still have your couch."
      },
      {
        id: "more-proof",
        label: "Ask Jordan for a second screenshot that shows the transaction number.",
        feedback: "Asking for more detail feels like checking, and a transaction number looks official. But it’s still a picture from the buyer, and a fake can include any number. What settles it is your own account, and you can check that yourself right now."
      }
    ],
    bestChoiceId: "wait",
    decisiveEvidenceIds: ["account"],
    whyDecisive: "It’s the only evidence that doesn’t come from Jordan. The app says payments show up right away, even pending ones, and nothing has arrived.",
    outcome: "No payment from Jordan ever arrived. Sellers who waited watched Jordan say they’d “sort it out with the bank” and drive off, then sold the couch two days later to a buyer whose money showed up first. Sellers who handed it over lost the couch and never got the $350. Nobody learned whether Jordan made a mistake or ran a scam, and nobody needed to: the account was the only record that counted.",
    takeaway: "A receipt shows what the sender says happened. Your own account shows what you actually received. Check it yourself, and hand things over once the money is there.",
    editorialSources: [
      {
        title: "FTC: Selling stuff online? Here’s how to avoid a scam",
        url: "https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam",
        note: "General advice for online sellers. The payment app in the case is fictional; “shows up right away, even pending” is a fact of the case, not a claim about a real app."
      }
    ]
  },

  {
    id: "appointment-moved",
    title: "The Appointment That Moved",
    headline: "A text says tomorrow’s appointment moved up an hour. Your ride is booked for the old time.",
    teaser: "A clinic text moves your appointment earlier. Do you change your ride?",
    opening: [
      "It’s 6:15 on Wednesday evening. Your follow-up with Dr. Patel is tomorrow at 10:00 AM, and you’ve booked a ride for 9:30.",
      "A text just arrived: “Northside Family Clinic: Your appointment on Thu has been moved to 9:00 AM with Dr. Patel. Reply C to confirm.”",
      "The clinic’s phones are closed until 8 AM. The ride service takes changes until 8 PM tonight."
    ],
    decisionPrompt: "What do you do about tomorrow morning?",
    evidence: [
      {
        id: "text",
        label: "The text thread",
        kind: "message",
        summary: "Every message you’ve had from this sender",
        body: [
          { chat: [
            { from: "them", name: "55012", time: "2 weeks ago", text: "Northside Family Clinic: You’re booked with Dr. Patel on Thu at 10:00 AM. Reply C to confirm." },
            { from: "you", text: "C" },
            { from: "them", name: "55012", text: "Thanks, you’re confirmed. See you then!" },
            { from: "them", name: "55012", time: "Today 6:12 PM", text: "Northside Family Clinic: Your appointment on Thu has been moved to 9:00 AM with Dr. Patel. Reply C to confirm." }
          ] },
          { note: "No links in any of the messages." }
        ]
      },
      {
        id: "confirmation",
        label: "Your original confirmation email",
        kind: "email",
        summary: "Sent when you booked, two weeks ago",
        body: [
          { rows: [
            { label: "From", value: "Northside Family Clinic" },
            { label: "Subject", value: "Your appointment is confirmed" }
          ] },
          "You’re booked with **Dr. Priya Patel** on **Thursday at 10:00 AM** for a follow-up visit.",
          "Need to change it? Sign in to the patient portal or call us at (555) 014-2200. We may text you about changes to your visit."
        ]
      },
      {
        id: "portal",
        label: "The patient portal",
        kind: "account",
        summary: "Opened from your own bookmark, not from the text",
        body: [
          "You open the portal from the bookmark you saved at your first visit and sign in.",
          { heading: "Upcoming visits" },
          { rows: [
            { label: "When", value: "Thu, 9:00 AM" },
            { label: "With", value: "Dr. Priya Patel" },
            { label: "Type", value: "Follow-up visit" },
            { label: "Status", value: "Rescheduled by clinic" },
            { label: "Updated", value: "Today, 5:58 PM" }
          ] },
          { note: "Message from the clinic: “Dr. Patel’s Thursday afternoon is now a procedure block, so morning visits have moved up one hour. Sorry for the short notice.”" }
        ]
      }
    ],
    choices: [
      {
        id: "ignore",
        label: "Keep the 10:00 plan. A surprise text changing your appointment is a classic scam.",
        feedback: "Being wary of surprise messages is a good habit, and fake appointment texts do exist. But this time you didn’t have to guess. The portal, which you opened yourself, shows the same new time. Keeping the old plan means arriving an hour late and probably waiting weeks for a new appointment."
      },
      {
        id: "move-ride",
        label: "Move your ride to 8:30 and plan on the 9:00 appointment.",
        feedback: "This is the strongest move. You checked the change through something you already trusted, your own portal bookmark, and it matches the text. The message was genuine, and your ride now gets you there on time."
      },
      {
        id: "wait-call",
        label: "Wait until the clinic opens at 8 AM and call before changing anything.",
        feedback: "Calling a number you already had is a solid way to check a surprise message. Here, though, the ride service’s 8 PM deadline passes long before the clinic opens, and the portal already confirmed the change. Waiting would leave you without a ride that gets you there by 9."
      }
    ],
    bestChoiceId: "move-ride",
    decisiveEvidenceIds: ["portal"],
    whyDecisive: "You reached the portal on your own, from a bookmark, not through the text. It shows the same 9:00 time, updated by the clinic just before the text was sent.",
    outcome: "The change was real. Dr. Patel’s afternoon became a procedure block, so the clinic moved morning visits up an hour and texted everyone affected. Patients who moved their ride to 8:30 checked in with time to spare. Those who kept the 10:00 plan arrived after their slot had passed.",
    takeaway: "Not every surprise message is a scam. Check it through something you already trust, like your own bookmark or a number you had before the message arrived. If that agrees, act on it.",
    editorialSources: []
  },

  {
    id: "better-deal",
    title: "The Better Deal",
    headline: "Two hotels, two nights. One says $109 a night, the other $129. Price is all that matters.",
    teaser: "Two hotel prices for the same weekend. Which one is really cheaper?",
    opening: [
      "You’re going to a friend’s wedding and need a room for Friday and Saturday night. You don’t care about the view, breakfast or the pool. You just want to spend the least.",
      "Two hotels near the venue show up in your search: Harbor Inn at $109 a night and The Linden at $129 a night."
    ],
    decisionPrompt: "Price is your only priority. Which do you book?",
    evidence: [
      {
        id: "search",
        label: "The search results",
        kind: "web",
        summary: "Hotels near the venue, Fri–Sun",
        body: [
          { rows: [
            { label: "Harbor Inn · ★ 4.1 · “Great deal”", value: "$109 / night" },
            { label: "The Linden · ★ 4.3", value: "$129 / night" }
          ] },
          { note: "Fine print at the bottom of the page: “Nightly rates shown. Taxes and fees may apply at checkout.”" }
        ]
      },
      {
        id: "harbor",
        label: "Harbor Inn checkout",
        kind: "receipt",
        summary: "Friday to Sunday, 2 nights",
        body: [
          { rows: [
            { label: "Room · 2 nights × $109", value: "$218.00" },
            { label: "Resort fee (mandatory) · 2 × $22", value: "$44.00" },
            { label: "Taxes", value: "$16.00" },
            { label: "Total", value: "$278.00", total: true }
          ] },
          { note: "Resort fee covers Wi-Fi, parking and pool access." }
        ]
      },
      {
        id: "linden",
        label: "The Linden checkout",
        kind: "receipt",
        summary: "Friday to Sunday, 2 nights",
        body: [
          { rows: [
            { label: "Room · 2 nights × $129", value: "$258.00" },
            { label: "Resort fee", value: "None" },
            { label: "Taxes", value: "Included in rate" },
            { label: "Total", value: "$258.00", total: true }
          ] }
        ]
      }
    ],
    choices: [
      {
        id: "harbor",
        label: "Book Harbor Inn. It’s $20 a night cheaper.",
        feedback: "That’s what the search results suggest, and comparing nightly rates is how most people shop. But the nightly rate isn’t what you pay. Harbor Inn adds a mandatory $22-a-night resort fee plus taxes, so two nights come to $278. That’s $20 more than The Linden."
      },
      {
        id: "linden",
        label: "Book The Linden.",
        feedback: "This is the strongest move. The Linden’s $129 rate already includes taxes and has no resort fee, so two nights cost $258, which is $20 less than Harbor Inn’s $278. You only see that by comparing the final totals for the same dates."
      },
      {
        id: "harbor-perks",
        label: "Book Harbor Inn. Its resort fee covers Wi-Fi, parking and the pool, so it’s still the better value.",
        feedback: "Counting what a fee includes makes sense when you’ll use those things. But you said price is your only priority, and perks you don’t need don’t lower the bill. Harbor Inn still totals $278, compared with $258 at The Linden."
      }
    ],
    bestChoiceId: "linden",
    decisiveEvidenceIds: ["harbor", "linden"],
    whyDecisive: "Only the two checkout pages show what you’d actually pay for the same two nights: $278 at Harbor Inn and $258 at The Linden.",
    outcome: "The Linden charged $258 for the two nights. Harbor Inn, booked from the same search for the same nights, charged $278 once its mandatory resort fee and taxes were added.",
    takeaway: "Compare the final total for the same dates, not the nightly rate. Mandatory fees are part of the price.",
    editorialSources: [
      {
        title: "FTC: Rule on Unfair or Deceptive Fees, frequently asked questions",
        url: "https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions",
        note: "Since May 12, 2025, US hotels and short-term rentals must include mandatory fees when they show a price, but government taxes can still be left out, so comparing final totals still matters. The hotels and search page in the case are fictional."
      }
    ]
  }
];
