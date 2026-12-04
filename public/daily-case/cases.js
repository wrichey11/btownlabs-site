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
    outcome: "You told Jordan you’d gladly load the couch as soon as the money showed up. Ten minutes later there was still nothing. Jordan said they’d “sort it out with the bank” and drove off, and no payment ever arrived. You never learned whether it was a mistake or a scam, and you didn’t need to. The couch stayed with you until money actually arrived, and it sold two days later.",
    takeaway: "A receipt shows what the sender says happened. Your own account shows what you actually received. Check it yourself, and hand things over once the money is there.",
    editorialSources: [
      {
        title: "FTC: Selling stuff online? Here’s how to avoid a scam",
        url: "https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam",
        note: "General advice for online sellers. The payment app in the case is fictional; “shows up right away, even pending” is a fact of the case, not a claim about a real app."
      }
    ]
  }
];
