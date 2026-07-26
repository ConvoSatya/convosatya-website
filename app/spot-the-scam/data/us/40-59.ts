import type { RoundDef } from "../rounds";

// US / 40-59 content. Three rounds, escalating difficulty, covering the
// scams that hit this age group from both directions: Medicare/Social
// Security phishing as they near eligibility, family-emergency wire scams
// targeting their own kids or parents, fake investment/retirement pitches,
// tech-support scams, and AI voice/video-clone impersonation. Same arc as
// every other pool: round 1 (easier, obvious tells) → round 2 (medium,
// believable family/retirement pressure + a safe decoy) → round 3 (harder,
// subtler impersonation + more safe decoys).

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
          sender: "Medicare (text)",
          segments: [
            { text: "Your new Medicare card is ready. " },
            { text: "Confirm your Social Security number here to have it mailed", flag: true },
            { text: " or your benefits may be delayed." },
          ],
          explain:
            "Medicare never texts asking for your Social Security number — real Medicare communication comes by mail, and this is a data-harvesting scam.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Social Security Administration",
          text: "Your annual Social Security statement is now available online at the official ssa.gov — no login link needed, just visit the site directly.",
          isScam: false,
          explain:
            "A safe, low-pressure notice that tells you to go to the OFFICIAL site yourself rather than clicking a link — that's the real pattern to look for.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Your 'employer' HR (email)",
          lines: [
            "We're updating our payroll system and need everyone to re-verify their direct deposit info.",
            "Please click this link and enter your bank account and routing number by end of day.",
          ],
          options: [
            { id: "a", text: "They rush you to reenter bank details through an outside link", correct: true },
            { id: "b", text: "They handle this through your existing HR payroll portal" },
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
            { id: "m1a", text: "Your prescription refill is ready for pickup at your usual pharmacy.", isScam: false },
            { id: "m1b", text: "Your car's extended warranty expires today — press 1 now to renew before it's too late!", isScam: true },
            { id: "m1c", text: "This is your bank's fraud team — read us the code we just sent to verify a large purchase.", isScam: true },
            { id: "m1d", text: "Your property tax bill is available to view on your county's official website.", isScam: false },
            { id: "m1e", text: "You've won a free cruise! Just pay the $199 port fee to claim your cabin.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is Amazon. We detected a $799 charge on your account for an Apple Watch. If this wasn't you, press 1 to speak with a representative and secure a refund.",
          options: [
            { id: "a", label: "Tech/company impersonation scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "Amazon never calls you about a 'charge' like this — pressing 1 connects you to a scammer posing as support, who will ask for remote access or payment info to 'refund' you.",
        },
      },
    ],
  },

  // ── Round 2 — Caught in the Middle ────────────────────────────────────────
  {
    number: 2,
    title: "Caught in the Middle",
    tagline: "Scams aimed at parents, kids, and retirement plans.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown (claims to be your adult child)",
          segments: [
            { text: "Mom/Dad, I lost my phone, this is my temporary number. " },
            { text: "I need you to send $800 to this account for an emergency, please don't call me right now", flag: true },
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
          sender: "'Financial Advisor' (LinkedIn DM)",
          lines: [
            "I specialize in helping people your age maximize retirement savings.",
            "I can get you into a private fund with guaranteed 15% annual returns — just need $2,000 to start.",
          ],
          options: [
            { id: "a", text: "They promise guaranteed high returns with no license or paperwork", correct: true },
            { id: "b", text: "They provide their FINRA/SEC license info upfront" },
            { id: "c", text: "They recommend rolling over your 401k through your existing provider instead" },
          ],
          explain:
            "'Guaranteed' high returns from an unsolicited DM is the hallmark of an investment scam — real advisors are licensed, verifiable, and never guarantee returns.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "m2a", text: "Your homeowner's insurance renewal is available to review in your online portal.", isScam: false },
            { id: "m2b", text: "Your roof has storm damage — we're in your neighborhood today only, sign now for a free inspection and same-day discount!", isScam: true },
            { id: "m2c", text: "This is the IRS. You owe back taxes — settle now with gift cards or a warrant will be issued for your arrest today.", isScam: true },
            { id: "m2d", text: "Your child's college tuition portal shows the payment posted successfully.", isScam: false },
            { id: "m2e", text: "You've been selected for a reverse mortgage with no fees — call now before this limited offer ends!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is tech support. We detected malware on your computer that's stealing your banking information. Call this number immediately and allow us remote access to fix it.",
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
  // Subtler tells + more safe decoys, same arc as every other pool's round 3.
  {
    number: 3,
    title: "Nothing's Off Limits",
    tagline: "The subtle ones — trust your gut, not the pressure.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Your 'Bank' (secure email look-alike)",
          segments: [
            { text: "We've detected suspicious login attempts on your account. " },
            { text: "Please confirm your online banking password here to keep your account secure", flag: true },
            { text: " within the next hour." },
          ],
          explain:
            "Your bank will never ask you to 'confirm' your password anywhere — that's the one thing it never needs, and this link exists purely to steal it.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Utility Company",
          text: "This is a courtesy reminder that your bill of $142 is due on the 15th. Pay anytime through the official app or website — no rush.",
          isScam: false,
          explain:
            "A calm reminder with no threat of same-day shutoff and no outside payment link — this is what a real utility notice looks like.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (video call, looks/sounds like your spouse)",
          lines: [
            "You get a video call that looks and sounds exactly like your spouse, sounding panicked.",
            "They say they're stranded and need $2,500 wired right now to a new account, and to keep it quiet for now.",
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
            { id: "m3a", text: "Your Fidelity 401k statement shows your contribution posted as scheduled.", isScam: false },
            { id: "m3b", text: "This is your county courthouse — you missed jury duty and a warrant is out. Pay the fine now with a prepaid card to resolve it.", isScam: true },
            { id: "m3c", text: "Your credit card issuer sent a routine year-end summary — view it anytime in your online account.", isScam: false },
            { id: "m3d", text: "You've inherited funds from a distant relative overseas — just pay the transfer tax to release the inheritance.", isScam: true },
            { id: "m3e", text: "This is your grandchild's school — they were in a minor accident, wire $1,500 for medical costs immediately, don't call the school directly.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is your mortgage company. Due to a system error, you've overpaid by $6,200. Please send the difference back via gift cards to avoid a formal collections notice.",
          options: [
            { id: "a", label: "Refund / overpayment scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "The 'overpayment' never happened — no real company asks for money back in gift cards, and a genuine billing error is fixed by adjusting your account, not demanding a personal repayment.",
        },
      },
    ],
  },
];
