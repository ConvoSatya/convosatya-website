import type { RoundDef } from "../rounds";

// US / 25-39 content. Three rounds, escalating difficulty, covering the
// scams that hit established adults: delivery/HOA phishing, school/childcare
// impersonation, boss gift-card requests, business-email-compromise wire
// fraud at home closings, AI voice-clone family emergencies, and utility
// shut-off threats. Same arc as every other pool: round 1 (easier, obvious
// tells) → round 2 (medium, believable family/work pressure + a safe decoy)
// → round 3 (harder, subtler impersonation + more safe decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Grown-Up Problems ───────────────────────────────────────────
  {
    number: 1,
    title: "Grown-Up Problems",
    tagline: "The scams life throws at you next.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "USPS",
          segments: [
            { text: "Your package couldn't be delivered due to an incomplete address. " },
            { text: "Update your address and pay a $2.99 redelivery fee here", flag: true },
            { text: " within 24 hours or it will be returned." },
          ],
          explain:
            "USPS doesn't charge redelivery fees by text link — this is smishing designed to collect your card details through a fake portal.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Amazon",
          text: "Your order of Kitchen Scale has shipped! Track your package anytime in the Amazon app or website.",
          isScam: false,
          explain:
            "A normal shipping update — no link to click, no fee, no urgency. Not every notification is a trap.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Property Manager (text)",
          lines: [
            "Hi, this is your HOA — we noticed a violation on your account.",
            "Pay the $150 fine today through this link to avoid it doubling tomorrow.",
          ],
          options: [
            { id: "a", text: "They pressure a same-day payment through an unofficial link", correct: true },
            { id: "b", text: "They mail an official notice with an appeal process" },
            { id: "c", text: "They schedule a call to discuss the violation" },
          ],
          explain:
            "Real HOAs send formal notices by mail with a dispute process — not a rushed text demanding payment through a random link today.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "f1a", text: "Your Netflix payment failed. Update your billing info here: netflix-billing-support.com", isScam: true },
            { id: "f1b", text: "Your Target order #55291 was delivered. Rate your experience in the app.", isScam: false },
            { id: "f1c", text: "FedEx: Pay the $3.50 customs fee to release your package for delivery today.", isScam: true },
            { id: "f1d", text: "Your mortgage servicer statement is ready to view in your online account.", isScam: false },
            { id: "f1e", text: "You've been chosen for a free kitchen remodel! Call now to claim your prize before it expires.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "Your car's extended warranty is about to expire! Press 1 now to renew and avoid costly repairs.",
          options: [
            { id: "a", label: "Auto warranty scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "These robocalls target any phone number regardless of whether you even own the car in question — a classic scam that preys on the fear of a big repair bill.",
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
          sender: "School (text)",
          segments: [
            { text: "This is Lincoln Elementary front office. " },
            { text: "We need your card on file updated for the field trip fee — click here to update it", flag: true },
            { text: " before the trip tomorrow." },
          ],
          explain:
            "Schools handle payments through their official portal, not a text link the day before a trip — that urgency plus outside link is the scam pattern.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We blocked a $680 charge at an unfamiliar merchant on your card ending 7723. If this was you, no action needed. If not, call the number on your card.",
          isScam: false,
          explain:
            "No link, no urgency to click anything, and it routes you to your own card's number — a textbook legitimate fraud alert.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "CEO (email, spoofed)",
          lines: [
            "Hi, I'm stuck in back-to-back meetings and need a quick favor.",
            "Can you buy $500 in gift cards for a client appreciation gift and send me the codes? I'll explain when I'm free.",
          ],
          options: [
            { id: "a", text: "They ask for gift card codes urgently, avoiding a call", correct: true },
            { id: "b", text: "They call you directly to confirm the request" },
            { id: "c", text: "They go through the normal purchasing/expense process" },
          ],
          explain:
            "'Urgent gift cards, can't talk right now' impersonating your boss is one of the most common workplace scams — always verify by calling a known number.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "f2a", text: "Your daycare's app shows tuition auto-paid on the 1st, as usual.", isScam: false },
            { id: "f2b", text: "This is your child's school nurse — she's sick, send $200 to this Venmo for the pharmacy pickup before we can release her.", isScam: true },
            { id: "f2c", text: "Your Chase Sapphire statement is ready to view online.", isScam: false },
            { id: "f2d", text: "Congratulations, you've won a Disney vacation package! Just pay the $89 'resort fee' to book your dates.", isScam: true },
            { id: "f2e", text: "This is IRS Collections — pay your back taxes today with gift cards or a warrant will be issued.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "We noticed unusual activity on your account and locked it for your protection. Verify your identity by entering your card number and PIN at this secure link.",
          options: [
            { id: "a", label: "Bank phishing scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Romance scam" },
          ],
          explain:
            "No bank ever asks for your PIN through a link — that's the one piece of information they never need, and scammers always want.",
        },
      },
    ],
  },

  // ── Round 3 — Adult Enough to Know Better ─────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every other pool's round 3.
  {
    number: 3,
    title: "Adult Enough to Know Better",
    tagline: "The tricky ones. Even careful people get caught.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Your Title Company (email)",
          segments: [
            { text: "Attached are the final wire instructions for your home closing tomorrow. " },
            { text: "Please note the routing number has changed — wire the $42,000 down payment to this updated account", flag: true },
            { text: " to avoid delays." },
          ],
          explain:
            "A LAST-MINUTE change to wire instructions before a real estate closing is the signature of business email compromise — always confirm any change by calling your title company on a known number, never by replying to the email.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "Your autopay for the mortgage was processed successfully this month. No action needed.",
          isScam: false,
          explain:
            "A routine, low-key confirmation — no link, no request, no urgency. The kind of message that's genuinely safe to ignore.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (video/voice call, sounds like your parent)",
          lines: [
            "You get a call that sounds exactly like your parent's voice, sounding scared.",
            "They say they've been in an accident and need $3,000 wired immediately, and to not tell anyone yet.",
          ],
          options: [
            { id: "a", text: "They rush you to wire money with no time to verify", correct: true },
            { id: "b", text: "They give you their lawyer's number to confirm first" },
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
            { id: "f3a", text: "Your child's Roblox account shows a purchase you didn't approve — dispute it in the official parental controls settings.", isScam: false },
            { id: "f3b", text: "This is child protective services — pay a fine now or your children will be removed from your home today.", isScam: true },
            { id: "f3c", text: "Your 401k statement from Fidelity is ready to view in your account.", isScam: false },
            { id: "f3d", text: "Your identity has been used in a crime in another state — settle this now by wiring bail money or face arrest.", isScam: true },
            { id: "f3e", text: "Congratulations, you're pre-approved for a mortgage refinance at 2%! Just provide your SSN and bank login to lock in the rate.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is your utility company. Your power will be shut off in 1 hour unless you pay your overdue balance immediately using a prepaid debit card at the nearest store.",
          options: [
            { id: "a", label: "Utility shut-off scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "Utility companies send written notices and never demand instant payment via prepaid cards under threat of same-hour shutoff — that pressure tactic is the scam.",
        },
      },
    ],
  },
];
