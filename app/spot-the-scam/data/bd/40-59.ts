import type { RoundDef } from "../rounds";

// Bangladesh / 40-59 content. Three rounds, escalating difficulty, covering
// the scams that hit this age group from both directions: provident-fund and
// bank KYC phishing, family-emergency bKash scams targeting their kids or
// parents, fake "guaranteed profit" investment pitches, tech-support scams,
// and police-impersonation / AI voice-clone impersonation. Same arc: round 1
// (easier) → round 2 (medium + safe decoys) → round 3 (harder, subtler
// impersonation + more decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Middle of It All ────────────────────────────────────────────
  {
    number: 1,
    title: "Middle of It All",
    tagline: "Balancing family, work, and the scams targeting both.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Provident Fund Office (SMS)",
          segments: [
            { text: "Your provident fund withdrawal request is ready. " },
            { text: "Confirm your account password and bank details here to release funds", flag: true },
            { text: " or your claim will be cancelled." },
          ],
          explain:
            "Your provident fund office never texts asking for your password or bank details — claims are processed through the official portal only. This link exists to steal your login.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Provident Fund Office",
          text: "Your PF passbook is now updated. View it anytime by logging into the official member portal directly — no link needed.",
          isScam: false,
          explain:
            "A safe, low-pressure notice that tells you to go to the OFFICIAL portal yourself, with no link to click and no urgency.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Your 'company' HR (email)",
          lines: [
            "We're updating our payroll system and need everyone to re-verify salary account details.",
            "Please click this link and enter your bank account and branch details by end of day.",
          ],
          options: [
            { id: "a", text: "They rush you to re-enter bank details through an outside link", correct: true },
            { id: "b", text: "They handle this through your existing HR system" },
            { id: "c", text: "They schedule a meeting to walk through the change together" },
          ],
          explain:
            "Legit payroll changes happen inside your company's actual HR system, not an emailed link with a same-day deadline — that combination is a classic phishing scam.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "p1a", text: "Your medicine refill is ready for pickup at your usual pharmacy.", isScam: false },
            { id: "p1b", text: "Your car's extended warranty expires today — press 1 now to renew before it's too late!", isScam: true },
            { id: "p1c", text: "This is your bank's fraud team — read us the OTP we just sent to verify a large purchase.", isScam: true },
            { id: "p1d", text: "Your property tax receipt is available on your city corporation's official website.", isScam: false },
            { id: "p1e", text: "You've won a free Cox's Bazar cruise! Just pay the ৳2,999 port fee to claim your cabin.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown caller",
          text: "This is Daraz. We detected a ৳45,000 charge on your account for a laptop. If this wasn't you, press 1 to speak with a representative and secure a refund.",
          options: [
            { id: "a", label: "Tech/company impersonation scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "Daraz never calls you about a 'charge' like this — pressing 1 connects you to a scammer posing as support, who will ask for remote access or payment info to 'refund' you.",
        },
      },
    ],
  },

  // ── Round 2 — Caught in the Middle ────────────────────────────────────────
  {
    number: 2,
    title: "Caught in the Middle",
    tagline: "Scams aimed at parents, kids, and retirement savings.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown (claims to be your adult child)",
          segments: [
            { text: "Abbu/Ammu, I lost my phone, this is my friend's number. " },
            { text: "I need you to send ৳15,000 to this account for an emergency, please don't call me right now", flag: true },
            { text: ", I'll explain everything later." },
          ],
          explain:
            "'Don't call me' plus an urgent money request from a new number is the exact shape of the family-emergency scam — always try to verify on the real, known number first.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We placed a temporary hold on your card after unusual activity. If this was you, no action is needed. Otherwise, call the number printed on your card.",
          isScam: false,
          explain:
            "A calm, no-link, no-deadline notice pointing you to your own card's number — this is what a genuine fraud hold looks like.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "'Financial Advisor' (WhatsApp)",
          lines: [
            "I specialize in helping people your age maximize retirement savings.",
            "I can get you into a private fund with guaranteed 3% monthly returns — just need ৳25,000 to start.",
          ],
          options: [
            { id: "a", text: "They promise guaranteed high returns with no license or paperwork", correct: true },
            { id: "b", text: "They provide their official registration info upfront" },
            { id: "c", text: "They recommend routing it through your existing bank instead" },
          ],
          explain:
            "'Guaranteed' monthly returns from an unsolicited WhatsApp message is the hallmark of an investment scam — real advisors are licensed, verifiable, and never guarantee returns.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "p2a", text: "Your home insurance renewal is available to review in your official policy portal.", isScam: false },
            { id: "p2b", text: "Your roof/terrace has damage — we're in your area today only, sign now for a free inspection and same-day discount!", isScam: true },
            { id: "p2c", text: "This is NBR Tax — you owe back taxes, settle now via bKash or a warrant will be issued for your arrest today.", isScam: true },
            { id: "p2d", text: "Your child's college fee portal shows the payment posted successfully.", isScam: false },
            { id: "p2e", text: "You've been selected for a loan top-up with zero fees — call now before this limited offer ends!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is tech support. We detected malware on your laptop stealing your banking information. Call this number immediately and allow us remote access to fix it.",
          options: [
            { id: "a", label: "Tech support scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "No real security company monitors your computer and calls you first — this is designed to get remote access to your machine and, from there, your accounts.",
        },
      },
    ],
  },

  // ── Round 3 — Nothing's Off Limits ────────────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every pool's round 3.
  {
    number: 3,
    title: "Nothing's Off Limits",
    tagline: "The subtle ones — trust your gut, not the pressure.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "'Bank' (secure email look-alike)",
          segments: [
            { text: "We've detected suspicious login attempts on your net banking. " },
            { text: "Please confirm your login password here to keep your account secure", flag: true },
            { text: " within the next hour." },
          ],
          explain:
            "Your bank will never ask you to 'confirm' your password anywhere — that's the one thing it never needs, and this link exists purely to steal it.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Electricity Board",
          text: "This is a courtesy reminder that your bill of ৳2,340 is due on the 15th. Pay anytime through the official app or website — no rush.",
          isScam: false,
          explain:
            "A calm reminder with no threat of same-day disconnection and no outside payment link — this is what a real utility notice looks like.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (video call, looks/sounds like your spouse)",
          lines: [
            "You get a video call that looks and sounds exactly like your spouse, sounding panicked.",
            "They say they're stranded and need ৳1,00,000 wired right now to a new account, and to keep it quiet for now.",
          ],
          options: [
            { id: "a", text: "They rush you to wire money with no time to verify and ask for secrecy", correct: true },
            { id: "b", text: "They calmly ask you to call their usual phone first" },
            { id: "c", text: "They suggest waiting until they're home to sort it out" },
          ],
          explain:
            "AI can now convincingly fake a familiar face and voice in real time — a video call is no longer proof of identity. Urgency plus secrecy is the tell; verify on a known number before sending anything.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "p3a", text: "Your provident fund statement shows your contribution posted as scheduled.", isScam: false },
            { id: "p3b", text: "This is the local court — you missed a summons and a warrant is out. Pay the fine now via bKash to resolve it.", isScam: true },
            { id: "p3c", text: "Your credit card issuer sent a routine year-end summary — view it anytime in your official account.", isScam: false },
            { id: "p3d", text: "You've inherited funds from a relative abroad — just pay the transfer tax to release the inheritance.", isScam: true },
            { id: "p3e", text: "This is your child's school — a minor accident occurred, transfer ৳20,000 for treatment immediately, don't call the school directly.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is your home loan bank. Due to a system error, you've overpaid by ৳85,000. Please send the difference back via flexiload cards to avoid a formal collections notice.",
          options: [
            { id: "a", label: "Refund / overpayment scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "The 'overpayment' never happened — no real bank asks for money back in recharge cards, and a genuine billing error is fixed by adjusting your account, not demanding personal repayment.",
        },
      },
    ],
  },
];
