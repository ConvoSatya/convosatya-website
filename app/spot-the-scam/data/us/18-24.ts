import type { RoundDef } from "../rounds";

// US / 18-24 content. Three rounds, escalating difficulty, covering the
// scams that hit young adults just starting out: fake jobs/gig offers,
// rental/deposit scams, student loan phishing, "guaranteed loan" fees,
// early-stage dating-app investment pitches, fake checks, and bank/IRS
// phishing. Same arc as every other pool: round 1 (easier, obvious tells) →
// round 2 (medium, believable financial pressure + a safe decoy) → round 3
// (harder, subtler impersonation + more safe decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Fresh Start ─────────────────────────────────────────────────
  {
    number: 1,
    title: "Fresh Start",
    tagline: "The scams waiting for you post-grad.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "HR — Remote Careers",
          segments: [
            { text: "Congrats! You're hired for our $28/hr work-from-home role. " },
            { text: "Just wire a $150 refundable deposit for your starter laptop kit", flag: true },
            { text: " and we'll ship it today." },
          ],
          explain:
            "No legitimate employer ever asks a new hire to pay for equipment upfront — that 'refundable deposit' is the entire scam; you'll never see it again.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Apartments.com Listing",
          text: "Great news! The landlord accepted your application. Please wire the $1,200 deposit via Zelle to secure the unit before someone else takes it — no in-person tour needed.",
          isScam: true,
          explain:
            "Being pushed to wire a deposit sight-unseen, with no tour and pressure about 'someone else taking it,' is the classic fake-rental-listing scam. Never pay for a place you haven't verified in person or through a licensed agent.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Recruiter — TalentBridge",
          lines: [
            "Hi! We loved your resume for the Data Entry Associate role.",
            "Before we schedule your interview, we just need you to complete ID verification and pay a $40 background check fee through this link.",
          ],
          options: [
            { id: "a", text: "They ask for payment before any real interview happens", correct: true },
            { id: "b", text: "They schedule a video interview with the hiring manager" },
            { id: "c", text: "They send an official offer letter on company letterhead" },
          ],
          explain:
            "Real employers pay for background checks themselves — they never bill the candidate. A 'fee before the interview' is a job-scam red flag.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y1a", text: "You're pre-approved for a $5,000 personal loan! No credit check — just pay a $99 processing fee first.", isScam: true },
            { id: "y1b", text: "Venmo: Your rent payment of $850 to Sunset Apartments was successful.", isScam: false },
            { id: "y1c", text: "Selling 2 concert tickets below face value — Venmo me first and I'll send the QR codes right after!", isScam: true },
            { id: "y1d", text: "Your student loan servicer changed to MOHELA. Log in at the official studentaid.gov to check your balance.", isScam: false },
            { id: "y1e", text: "Congrats, you're our monthly cash giveaway winner! Send $25 in gift cards to cover the 'transfer fee' and claim your $1,000.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown recruiter",
          text: "We reviewed your LinkedIn and want to offer you a remote brand ambassador role — $500/week. Just cash this check we're sending and wire back the 'training fee' portion.",
          options: [
            { id: "a", label: "Fake check / job scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Investment scam" },
          ],
          explain:
            "The 'cash this check, wire part back' trick is a classic fake-check scam — the check bounces days later and you're on the hook for the money you wired.",
        },
      },
    ],
  },

  // ── Round 2 — Adulting Hard ───────────────────────────────────────────────
  {
    number: 2,
    title: "Adulting Hard",
    tagline: "Rent, credit, and 'easy money.'",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "IRS Notice (text)",
          segments: [
            { text: "Your tax refund of $1,240 is ready. " },
            { text: "Confirm your bank routing and account number here to receive direct deposit", flag: true },
            { text: " within 24 hours." },
          ],
          explain:
            "The IRS never texts you asking for bank details — refunds are set up through your actual tax return, not a text link. This is phishing for your account info.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Discover Card",
          text: "Your card ending in 4482 was used for a $312 charge at an unfamiliar merchant. If this wasn't you, call the number on the back of your card — we'll never ask for your full card number or PIN by text.",
          isScam: false,
          explain:
            "This is what a real fraud alert looks like: no link, no urgency to 'verify' info, and it points you to the number on your own card. Not every alert is a scam.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "CryptoMentor_23 (dating app match)",
          lines: [
            "I've really enjoyed talking to you these past few weeks 💙",
            "I've been making great returns on this trading platform — want me to show you? Even $200 to start turns into real money fast.",
          ],
          options: [
            { id: "a", text: "They guide you to deposit money on a platform they control", correct: true },
            { id: "b", text: "They suggest meeting in person first before discussing money" },
            { id: "c", text: "They recommend a licensed, well-known brokerage" },
          ],
          explain:
            "Weeks of chatting building trust, then a 'guaranteed' trading platform pitch, is the pig-butchering playbook — the platform is fake and any money deposited is gone.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y2a", text: "Zelle: You received $60.00 from Sam K.", isScam: false },
            { id: "y2b", text: "Your electric bill is overdue — pay now via this link or service is shut off in 1 hour: powerco-pay-now.com", isScam: true },
            { id: "y2c", text: "Your Experian credit report is ready to view for free at the official AnnualCreditReport.com.", isScam: false },
            { id: "y2d", text: "I'm a hiring manager and love your profile — send your SSN and a copy of your ID so I can start your background check before we've even talked.", isScam: true },
            { id: "y2e", text: "Your gym membership renews automatically on the 1st, as usual.", isScam: false },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "Hi, this is your apartment complex's leasing office. We overcharged your deposit by $400 — send us your bank login so we can process the refund directly.",
          options: [
            { id: "a", label: "Refund / phishing scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "No legitimate business ever needs your bank LOGIN to send you a refund — that's not how refunds work, and it hands over full access to your account.",
        },
      },
    ],
  },

  // ── Round 3 — The Real World ──────────────────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every other pool's round 3.
  {
    number: 3,
    title: "The Real World",
    tagline: "The subtle ones catch even sharp adults.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Venmo Support (chat)",
          segments: [
            { text: "We noticed a suspicious login attempt on your account. " },
            { text: "Reply with the 6-digit code we just texted you to lock it down", flag: true },
            { text: " immediately." },
          ],
          explain:
            "That code IS the login authorization — reading it to anyone, even 'support,' hands over your account. Real Venmo support never asks for your verification code.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We placed a temporary hold on a $940 transaction that looked unusual for your account. No action needed unless you don't recognize it — then call the number on your card.",
          isScam: false,
          explain:
            "A real fraud hold: no link, no countdown, no request for personal info — just a heads-up and a way to verify using YOUR OWN card's number. That's the safe pattern.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New LinkedIn contact",
          lines: [
            "I run a small investment fund and noticed your background — impressive.",
            "I only take a few new clients personally. Comfortable starting with $500 to see the kind of returns I generate?",
          ],
          options: [
            { id: "a", text: "They ask for money before showing any verifiable track record", correct: true },
            { id: "b", text: "They provide SEC registration info and audited results upfront" },
            { id: "c", text: "They suggest you consult a financial advisor first" },
          ],
          explain:
            "A real fund manager doesn't cold-DM strangers on LinkedIn offering personal access — this is an investment scam that relies on flattery to skip due diligence.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y3a", text: "This is your bank's fraud department calling — read us your one-time passcode to cancel the fraudulent charge.", isScam: true },
            { id: "y3b", text: "Your Chipotle order is ready for pickup.", isScam: false },
            { id: "y3c", text: "You're eligible for federal student loan forgiveness — apply now with your FSA ID and password here: studentaid-forgiveness-apply.net", isScam: true },
            { id: "y3d", text: "Your car's extended warranty is expiring — a certified installment plan is available through the manufacturer's official site.", isScam: false },
            { id: "y3e", text: "Congratulations, you've been selected for a home down-payment grant! Just cover the $300 application fee to secure it.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is Sarah from HR at a well-known company. We'd like to offer you a signing bonus of $2,000 — just send us your bank details so we can deposit it before your official start date.",
          options: [
            { id: "a", label: "Fake job / advance-fee scam", correct: true },
            { id: "b", label: "Tech support scam" },
            { id: "c", label: "Marketplace scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Real signing bonuses are processed through official payroll once you're actually hired — never before, and never by handing bank details to an unverified recruiter over email or text.",
        },
      },
    ],
  },
];
