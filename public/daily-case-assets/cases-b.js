/*
 * The Daily Case, set B: scams that often target people over 70.
 * Played at /daily-case/b. Same fields as cases.js (see the notes at the top of that file).
 * Plain wording and short sentences on purpose: this set is shown with larger text.
 */
window.DAILY_CASES_B = [
  {
    id: "grandson-call",
    title: "The Call From Your Grandson",
    headline: "Your grandson calls in tears. He needs $2,000 tonight, and he begs you not to tell his parents.",
    teaser: "Your grandson is in trouble and needs money tonight. Do you send it?",
    opening: [
      "It’s 7:40 in the evening. The phone rings. A young man is crying. “Grandma? It’s me. I’m in trouble.”",
      "You ask, “Danny?” He says yes. He was in a car accident, and the police are holding him. He needs $2,000 for bail tonight. He has a bad cold, he says, so his voice sounds different.",
      "“Please don’t tell Mom and Dad. My lawyer, Mr. Hayes, will call you in ten minutes to tell you how to pay.”"
    ],
    decisionPrompt: "The lawyer will call back in ten minutes. What do you do?",
    evidence: [
      {
        id: "call",
        label: "What the caller said",
        kind: "message",
        summary: "Notes from the call",
        body: [
          { chat: [
            { from: "them", name: "Caller", time: "7:40 PM", text: "Grandma? It’s me. I’m in trouble." },
            { from: "you", text: "Danny? Is that you?" },
            { from: "them", name: "Caller", text: "Yeah, it’s Danny. I have a really bad cold." },
            { from: "them", name: "Caller", text: "Please don’t tell Mom and Dad. They’ll be so mad." },
            { from: "them", name: "Caller", text: "Mr. Hayes says it has to be cash or gift cards, because the bank is closed." }
          ] },
          { note: "You said Danny’s name first. The caller never said it on his own." }
        ]
      },
      {
        id: "recent",
        label: "Your phone’s recent calls",
        kind: "account",
        summary: "The list of calls on your phone",
        body: [
          { rows: [
            { label: "Today 7:40 PM", value: "(469) 555-0187 · Unknown" },
            { label: "3 weeks ago", value: "Danny (cell) · (512) 555-0143" },
            { label: "Last month", value: "Carol (daughter) · (512) 555-0122" }
          ] },
          { note: "Tonight’s number is not saved in your phone." }
        ]
      },
      {
        id: "text",
        label: "A text to Danny’s own number",
        kind: "message",
        summary: "You sent it while you waited",
        body: [
          "While you wait, you text the number saved as “Danny (cell)” in your phone.",
          { chat: [
            { from: "you", time: "7:46 PM", text: "Danny, are you OK? Please call me." },
            { from: "them", name: "Danny (cell)", time: "7:47 PM", text: "Hi Grandma! I’m fine, just at the library studying. Is everything OK? I’ll call you after 8 ❤️" }
          ] }
        ]
      }
    ],
    choices: [
      {
        id: "pay",
        label: "Get the money ready for the lawyer. Danny sounds scared, and there’s no time to lose.",
        feedback: "Wanting to help a grandchild fast is natural, and the caller counts on it. But Danny answered from his own phone, and he’s fine. A cold, a bad line or a computer-made voice can sound close enough when you’re worried. Cash and gift cards are almost impossible to get back once they’re sent."
      },
      {
        id: "quiz",
        label: "When the lawyer calls, ask a question only Danny would know.",
        feedback: "Testing the caller is a smart instinct. But scammers dodge questions (“I can’t think straight right now”), guess, or find answers online. And you’d still be talking to them. You already have something better: Danny answered from the number you’ve always had for him."
      },
      {
        id: "tell",
        label: "Don’t pay. Tell the lawyer no, and call Danny’s parents to tell them about the call.",
        feedback: "This is the strongest move. Danny’s own phone says he’s fine, so there is nothing to pay for. Calling his parents also breaks the “don’t tell anyone” rule, which is there to stop you from checking."
      }
    ],
    bestChoiceId: "tell",
    decisiveEvidenceIds: ["text"],
    whyDecisive: "Danny answered from the number saved in your phone, and he’s safe at the library. The caller used a number you don’t know.",
    outcome: "Danny was at the library the whole time. “Mr. Hayes” called back twice, then hung up when he heard you had talked to Danny’s parents. Danny’s mom said a woman at her church got the same call last month and lost $4,000 in gift cards.",
    takeaway: "If a call asks for money fast and says to keep it secret, hang up. Call your family member yourself, on a number you already have. A real emergency will still be real five minutes later.",
    editorialSources: [
      {
        title: "FTC: Family emergency scams",
        url: "https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money",
        note: "Scammers pose as a grandchild or other relative, ask for secrecy, and ask for cash, gift cards or wire transfers. Names and numbers in the case are fictional (555 numbers)."
      }
    ]
  },

  {
    id: "computer-warning",
    title: "The Warning on Your Computer",
    headline: "An alarm is beeping, the screen is red, and a warning says to call a number right now.",
    teaser: "A loud warning takes over your computer. Do you call the number?",
    opening: [
      "You’re looking up a recipe for apple crumb cake. Suddenly the screen turns red and the speakers start beeping.",
      "A box says your computer has a virus and your bank information is at risk. It gives a phone number for “Microsoft Support” and says not to turn the computer off.",
      "You try to close the box with the X in the corner. It doesn’t go away."
    ],
    decisionPrompt: "The beeping won’t stop. What do you do?",
    evidence: [
      {
        id: "popup",
        label: "The warning on your screen",
        kind: "web",
        summary: "Exactly what the box says",
        body: [
          { heading: "⚠️ SECURITY ALERT" },
          { rows: [
            { label: "Message", value: "Your computer is infected with spyware. Your bank details are at risk." },
            { label: "Call", value: "Microsoft Support · 1-888-555-0136" },
            { label: "Warning", value: "Do not restart or close this window." },
            { label: "Button", value: "“Scan now”" }
          ] },
          { note: "The bar at the very top of the window, where web addresses appear, says: secure-alert-pc.help/warning" }
        ]
      },
      {
        id: "security",
        label: "Your computer’s own security check",
        kind: "account",
        summary: "You open it yourself from the Start menu",
        body: [
          "You click Start, type “Security,” and open the security app that came with your computer.",
          { rows: [
            { label: "Viruses and threats", value: "No current threats" },
            { label: "Last scan", value: "Today, 9:02 AM" },
            { label: "Status", value: "Your computer is protected" }
          ] }
        ]
      },
      {
        id: "before",
        label: "What you clicked just before",
        kind: "web",
        summary: "On the recipe page",
        body: [
          "A box on the recipe page said “Is your computer running slow? Click to check.” You tapped it by accident while scrolling.",
          "The red warning opened right after, in your web browser."
        ]
      }
    ],
    choices: [
      {
        id: "call",
        label: "Call the number. It says Microsoft, and your bank information may be at risk.",
        feedback: "The warning is made to look official and to frighten you, so calling feels like the safe thing. But the address at the top shows it’s a web page, not a message from your computer. And the security app you opened yourself found nothing. The person who answers would ask to control your computer, then charge you for repairs you don’t need."
      },
      {
        id: "scan",
        label: "Click “Scan now” on the warning to see how bad it is.",
        feedback: "Wanting to see what’s wrong makes sense. But everything on that page is part of the trick, including the button. Clicking it could download something harmful or lead to another “call us now” screen. Your own security app already checked, and found nothing."
      },
      {
        id: "close",
        label: "Close the web browser, or turn the computer off and on. If you’re still worried, ask someone you trust.",
        feedback: "This is the strongest move. The warning is only a web page, so closing the browser makes it go away. If it won’t close, turning the computer off and on again is safe, whatever the box says. Your own security app shows nothing is wrong."
      }
    ],
    bestChoiceId: "close",
    decisiveEvidenceIds: ["popup", "security"],
    whyDecisive: "The address at the top shows the warning is a web page, not your computer talking. And the security app you opened yourself says there are no threats.",
    outcome: "When you closed the browser, the beeping stopped. When you opened it again, the recipe was back and the warning was gone. Your neighbor called a number like that last spring. She paid $399 for “repairs,” and later had to cancel her credit card.",
    takeaway: "Real warnings from your computer don’t ask you to call a phone number. If a screen says to call for help right now, close it. Then get help from someone you already know and trust.",
    editorialSources: [
      {
        title: "FTC: How to spot, avoid and report tech support scams",
        url: "https://consumer.ftc.gov/articles/0346-tech-support-scams",
        note: "Pop-up warnings with a phone number and urgent claims are a common tech support scam; legitimate security warnings don’t ask you to call. The web address, phone number and prices in the case are fictional."
      }
    ]
  },

  {
    id: "fraud-alert",
    title: "The Text From Your Bank",
    headline: "A text says someone used your card for $612. Is your bank warning you, or is someone tricking you?",
    teaser: "A text asks about a $612 purchase on your card. Is it real?",
    opening: [
      "It’s Saturday afternoon. Your phone buzzes with a text: “First City Bank: Did you make a $612.40 purchase at ElectroMart with your card ending in 4417? Reply YES or NO.”",
      "You haven’t bought anything at ElectroMart. You’ve heard a lot about fake bank texts lately.",
      "Your bank branch is closed until Monday morning."
    ],
    decisionPrompt: "What do you do about the text?",
    evidence: [
      {
        id: "thread",
        label: "The text thread",
        kind: "message",
        summary: "Every text you’ve had from this sender",
        body: [
          { chat: [
            { from: "them", name: "72265", time: "Last month", text: "First City Bank: Your checking balance is below $100." },
            { from: "them", name: "72265", time: "Today 2:14 PM", text: "First City Bank: Did you make a $612.40 purchase at ElectroMart with your card ending in 4417? Reply YES or NO." }
          ] },
          { note: "No links. The text doesn’t ask for your card number, PIN or password." }
        ]
      },
      {
        id: "app",
        label: "Your bank’s app",
        kind: "account",
        summary: "You open it yourself, the way you always do",
        body: [
          "You open the First City Bank app from your phone’s home screen and sign in.",
          { heading: "Alert" },
          { rows: [
            { label: "Card", value: "Ending in 4417" },
            { label: "Purchase", value: "$612.40 · ElectroMart (online)" },
            { label: "Status", value: "On hold until you answer" }
          ] },
          { note: "From the app: “Was this you? If we don’t hear from you within 24 hours, we’ll let this purchase go through.” Two buttons: “Yes, it was me” and “No, it wasn’t me.”" }
        ]
      },
      {
        id: "card",
        label: "The back of your card",
        kind: "receipt",
        summary: "Card ending in 4417",
        body: [
          { rows: [
            { label: "Lost or stolen card", value: "1-800-555-0199" },
            { label: "Hours", value: "24 hours a day" }
          ] }
        ]
      }
    ],
    choices: [
      {
        id: "ignore",
        label: "Ignore it. Texts about strange charges are usually scams.",
        feedback: "Being careful with surprise texts is a good habit. But this time you didn’t have to guess. Your bank’s app, which you opened yourself, shows the same alert. If you ignore it, the bank lets the $612.40 purchase go through tomorrow."
      },
      {
        id: "not-me",
        label: "Open your bank’s app yourself and tap “No, it wasn’t me.”",
        feedback: "This is the strongest move. You checked through the app you always use, and it shows the same purchase on hold. Telling the bank “No” there stops the charge. Calling the number on the back of your card would also have worked."
      },
      {
        id: "monday",
        label: "Wait until Monday and ask about it in person at your branch.",
        feedback: "Talking to someone at your branch feels safest, and it’s a good idea for many questions. But the app says the purchase goes through in 24 hours, long before Monday. Your own app already confirmed the alert is real, so you can answer it now."
      }
    ],
    bestChoiceId: "not-me",
    decisiveEvidenceIds: ["app"],
    whyDecisive: "You opened the app yourself, not through the text. It shows the same $612.40 purchase on hold and asks the same question.",
    outcome: "The alert was real. Someone had stolen your card number and tried to buy a TV online. Tapping “No, it wasn’t me” cancelled the purchase, and the bank mailed you a new card. People who waited until Monday had to dispute the charge to get their money back.",
    takeaway: "Not every bank text is a scam. Check it in your bank’s app, or call the number on the back of your card. Never use a phone number or link from the message itself.",
    editorialSources: [
      {
        title: "FDIC: Bank impersonation scams and fake banks",
        url: "https://fdic.gov/consumer-resource-center/2025-06/bank-impersonation-scams-and-fake-banks",
        note: "Advice to verify a bank message by contacting the bank through a channel you already know, such as its app or the number on your card. The bank, store and numbers in the case are fictional."
      }
    ]
  }
];
