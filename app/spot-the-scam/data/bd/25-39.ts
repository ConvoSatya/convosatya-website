import type { RoundDef } from "../rounds";

// Bangladesh / 25-39 content. Three rounds, escalating difficulty, covering
// the scams that hit working professionals and young families: courier/
// customs smishing, fake delivery refunds, boss-impersonation flexiload/
// gift-card requests, police-impersonation "arrest" calls, and business-
// email wire fraud. Same arc: round 1 (easier) → round 2 (medium + safe
// decoys) → round 3 (harder, subtler impersonation + more decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Everyday Problems ───────────────────────────────────────────
  {
    number: 1,
    title: "Everyday Problems",
    tagline: "The scams daily life throws at you.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Courier Service",
          segments: [
            { text: "Your parcel couldn't be delivered due to an incomplete address. " },
            { text: "Pay a ৳49 redelivery fee here to update your address", flag: true },
            { text: " within 24 hours or it will be returned." },
          ],
          explain:
            "Courier services don't collect redelivery fees by SMS link — this is smishing designed to steal your card details through a fake payment page.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Daraz",
          text: "Your order 'Pressure Cooker' has been shipped! Track it anytime in the Daraz app or website.",
          isScam: false,
          explain:
            "A normal shipping update — no link to click, no fee, no urgency. Not every notification is a trap.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Building Committee (WhatsApp)",
          lines: [
            "This is your building committee office — we noticed a maintenance violation on your flat.",
            "Pay the ৳2,000 fine today through this link to avoid it doubling tomorrow.",
          ],
          options: [
            { id: "a", text: "They pressure a same-day payment through an unofficial link", correct: true },
            { id: "b", text: "They put up a formal notice on the building notice board" },
            { id: "c", text: "They call a meeting to discuss the violation" },
          ],
          explain:
            "Real building committees notify residents formally with a dispute process — not a rushed WhatsApp message demanding payment through a random link today.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "w1a", text: "Your Netflix payment failed. Update your billing info here: netflix-billing-bd.com", isScam: true },
            { id: "w1b", text: "Your Daraz order #DZ5591 was delivered. Rate your experience in the app.", isScam: false },
            { id: "w1c", text: "Courier: Pay a ৳350 customs fee to release your package for delivery today.", isScam: true },
            { id: "w1d", text: "Your home loan EMI statement is ready to view in your bank's official app.", isScam: false },
            { id: "w1e", text: "You've been chosen for a free modular kitchen! Call now to claim before the offer expires.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown caller",
          text: "Sir, your car's extended warranty is about to expire! Press 1 now to renew and avoid costly repairs.",
          options: [
            { id: "a", label: "Auto warranty scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "These robocalls dial random numbers regardless of whether you even own a car — a classic scam that preys on fear of a big repair bill.",
        },
      },
    ],
  },

  // ── Round 2 — Family First ────────────────────────────────────────────────
  {
    number: 2,
    title: "Family First",
    tagline: "Scammers know what parents worry about.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "School (SMS)",
          segments: [
            { text: "This is the school front office. " },
            { text: "We need your bKash number updated for the field trip fee — click here to update", flag: true },
            { text: " before the trip tomorrow." },
          ],
          explain:
            "Schools collect fees through their official portal or in person, not a same-day SMS link — that urgency plus outside link is the scam pattern.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We blocked a ৳6,200 charge at an unfamiliar merchant on your card ending 7723. If this was you, no action needed. If not, call the number on your card.",
          isScam: false,
          explain:
            "No link, no urgency to click anything, and it routes you to your own card's number — a textbook legitimate fraud alert.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Boss (email, spoofed)",
          lines: [
            "Hi, I'm stuck in back-to-back meetings and need a quick favor.",
            "Can you buy ৳10,000 in flexiload cards for a client gift and send me the recharge PINs? I'll explain when I'm free.",
          ],
          options: [
            { id: "a", text: "They ask for recharge card PINs urgently, avoiding a call", correct: true },
            { id: "b", text: "They call you directly to confirm the request" },
            { id: "c", text: "They go through the normal company expense process" },
          ],
          explain:
            "'Urgent recharge cards, can't talk right now' impersonating your boss is one of the most common workplace scams — always verify by calling a known number.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "w2a", text: "Your child's school app shows fees auto-paid on the 1st, as usual.", isScam: false },
            { id: "w2b", text: "This is your child's school nurse — she's unwell, send ৳1,500 to this bKash for medicine before we can release her.", isScam: true },
            { id: "w2c", text: "Your credit card statement is ready to view in your bank's official app.", isScam: false },
            { id: "w2d", text: "Congratulations, you've won a Cox's Bazar vacation package! Just pay a ৳2,999 'resort fee' to book your dates.", isScam: true },
            { id: "w2e", text: "This is NBR Tax Collections — pay your dues today via bKash or a warrant will be issued.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "We noticed unusual activity and locked your account for protection. Verify your identity by entering your card number and PIN at this secure link.",
          options: [
            { id: "a", label: "Bank phishing scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Romance scam" },
          ],
          explain:
            "No bank ever asks for your PIN through a link — that's the one thing it never needs, and scammers always want.",
        },
      },
    ],
  },

  // ── Round 3 — Adult Enough to Know Better ─────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every pool's round 3.
  {
    number: 3,
    title: "Adult Enough to Know Better",
    tagline: "The tricky ones. Even careful people get caught.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "'RAB Officer' (video call)",
          segments: [
            { text: "Your NID is linked to a parcel containing illegal items seized at customs. " },
            { text: "To avoid arrest, stay on this video call and transfer your savings to this 'verification account'", flag: true },
            { text: " for 24-hour clearance." },
          ],
          explain:
            "This is a police-impersonation scam — real law enforcement never investigates over a video call or asks you to transfer money to be 'verified.' Hang up and visit your local thana in person.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "Your home loan EMI auto-debit was processed successfully this month. No action needed.",
          isScam: false,
          explain:
            "A routine, low-key confirmation — no link, no request, no urgency. The kind of message that's genuinely safe to ignore.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (voice call, sounds like your parent)",
          lines: [
            "You get a call that sounds exactly like your father's voice, sounding scared.",
            "He says he's been in an accident and needs ৳40,000 wired immediately, and to not tell anyone yet.",
          ],
          options: [
            { id: "a", text: "They rush you to wire money with no time to verify", correct: true },
            { id: "b", text: "They give you a hospital's number to confirm first" },
            { id: "c", text: "They ask you to call them back on their usual number" },
          ],
          explain:
            "AI voice-cloning can now fake a familiar voice convincingly. Any urgent money request with 'don't tell anyone' demands verification — hang up and call your parent's real number directly.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "w3a", text: "Your child's mobile game shows a purchase you didn't approve — dispute it in the official app store settings.", isScam: false },
            { id: "w3b", text: "This is Cyber Crime Unit — pay a fine now or a case will be filed against your family today.", isScam: true },
            { id: "w3c", text: "Your provident fund statement from the official office portal is ready to view.", isScam: false },
            { id: "w3d", text: "Your NID was used in a crime in another district — settle this now by transferring 'verification funds' or face arrest.", isScam: true },
            { id: "w3e", text: "Congratulations, you're pre-approved for a home loan top-up at 4%! Just share your net banking password to lock in the rate.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is your electricity board. Your power will be disconnected in 1 hour unless you pay your overdue balance immediately using this bKash number.",
          options: [
            { id: "a", label: "Utility disconnection scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "Electricity boards send written notices and never demand instant MFS payment under threat of same-hour disconnection — that pressure tactic is the scam.",
        },
      },
    ],
  },
];
