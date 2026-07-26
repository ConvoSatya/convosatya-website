import type { RoundDef } from "../rounds";

// Bangladesh / 18-24 content. Three rounds, escalating difficulty, covering
// the scams that hit students and young job-seekers: fake manpower/overseas-
// job agencies charging advance fees, registration-fee job offers, rental
// token scams, NID/bKash OTP phishing, and dating-app "guaranteed profit"
// pitches. Same arc: round 1 (easier) → round 2 (medium + safe decoys) →
// round 3 (harder, subtler impersonation + more decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Fresh Start ─────────────────────────────────────────────────
  {
    number: 1,
    title: "Fresh Start",
    tagline: "The scams waiting after college.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "HR — Prime Overseas Jobs",
          segments: [
            { text: "Congratulations! You're selected for a ৳45,000/month job in Malaysia. " },
            { text: "Pay a refundable ৳25,000 processing fee to secure your visa slot", flag: true },
            { text: " and we'll start your file today." },
          ],
          explain:
            "No genuine manpower agency demands full payment before your visa and job contract are verified. The 'refundable processing fee' is the entire scam — once paid, the 'agency' disappears.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Flat owner (listing group)",
          text: "The room is available! Many people are asking — send a ৳5,000 token via bKash right now to block it. You can visit after booking.",
          isScam: true,
          explain:
            "Pressure to pay a token BEFORE seeing the room, with 'many people are asking' urgency, is the fake-rental playbook. Never pay for a place you haven't visited or verified.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Facebook group — Part Time Jobs",
          lines: [
            "Earn ৳2,000-3,000 daily by liking Facebook videos! We even prepaid your first task — check your account, ৳100 already credited!",
            "For the next high-paying task, you just need to add ৳1,500 to your task wallet first.",
          ],
          options: [
            { id: "a", text: "Once you deposit, the 'wallet' can never be withdrawn again", correct: true },
            { id: "b", text: "You keep earning ৳100 per task with no deposit ever needed" },
            { id: "c", text: "They send a formal offer letter for a real job" },
          ],
          explain:
            "The small real payout first is bait — the moment you 'top up the task wallet,' withdrawals get blocked behind endless fees. That's the online task-job scam end-to-end.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y1a", text: "Instant ৳50,000 loan, no documents, approved in 5 minutes! Just pay ৳999 processing fee first.", isScam: true },
            { id: "y1b", text: "bKash: Your rent payment of Tk 6,000 to Karim Bhai was successful.", isScam: false },
            { id: "y1c", text: "Selling 2 concert tickets below price, bKash me first and I'll message the tickets right after!", isScam: true },
            { id: "y1d", text: "Your semester results are published on the official university website.", isScam: false },
            { id: "y1e", text: "Lucky draw: your number won ৳5,00,000! Pay ৳2,500 processing charge to release it.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown (WhatsApp)",
          text: "We saw your CV on a job portal. You're shortlisted for a ৳30,000/month data entry role — pay ৳799 for your offer letter and joining kit today!",
          options: [
            { id: "a", label: "Job / registration-fee scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Offer letters are free — always. Any job that charges for an offer letter, joining kit, or 'ID activation' is a scam.",
        },
      },
    ],
  },

  // ── Round 2 — Taka Problems ───────────────────────────────────────────────
  {
    number: 2,
    title: "Taka Problems",
    tagline: "Money, matches, and 'easy returns.'",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "NID Verification (SMS)",
          segments: [
            { text: "Your NID smart card is ready for update. " },
            { text: "Confirm your NID number and date of birth on this link", flag: true },
            { text: " to receive it within 24 hours." },
          ],
          explain:
            "The Election Commission never sends NID update links by SMS — updates happen at the official office or nidw.gov.bd only. This link is phishing for your personal details.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Dutch-Bangla Bank",
          text: "We blocked a ৳8,300 charge at an unfamiliar merchant on your card ending 4412. If this wasn't you, call the number on the back of your card. We never ask for your PIN or OTP.",
          isScam: false,
          explain:
            "A real bank alert: no link, no countdown, no OTP request — and it points you to the official number printed on your own card.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Ananya (dating app match)",
          lines: [
            "Talking to you these past few weeks has been so nice 💙",
            "By the way, my uncle taught me crypto trading — I made ৳80,000 last month. Want me to guide you? Even ৳5,000 is enough to start.",
          ],
          options: [
            { id: "a", text: "They guide you to deposit on a fake platform they control", correct: true },
            { id: "b", text: "They suggest meeting in person before any money talk" },
            { id: "c", text: "They recommend a licensed broker instead" },
          ],
          explain:
            "Weeks of warmth, then a 'guaranteed' trading platform pitch — that's pig-butchering. The platform shows fake profits until you try to withdraw.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y2a", text: "Electricity officer: Your bill is unpaid, power disconnects tonight 9:30 PM. Call immediately to avoid it.", isScam: true },
            { id: "y2b", text: "Nagad: You received Tk 250 from Aditi.", isScam: false },
            { id: "y2c", text: "Check your account balance anytime on the official bKash app.", isScam: false },
            { id: "y2d", text: "HR here — before the interview, share your NID, photo and a ৳500 verification fee.", isScam: true },
            { id: "y2e", text: "Your gym membership auto-renews on the 1st, as usual.", isScam: false },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown caller",
          text: "Sir, your bKash account KYC is expiring today. Your account will be frozen — just share your PIN and the OTP we send to keep it active.",
          options: [
            { id: "a", label: "MFS / OTP phishing scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "MFS agents never call for your PIN or OTP — that OTP is what authorizes the scammer's transaction. KYC updates happen at an official agent point only.",
        },
      },
    ],
  },

  // ── Round 3 — The Real World ──────────────────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every pool's round 3.
  {
    number: 3,
    title: "The Real World",
    tagline: "The subtle ones catch even sharp graduates.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "bKash Support (chat)",
          segments: [
            { text: "We noticed a suspicious login attempt on your wallet. " },
            { text: "Reply with the 6-digit code we just sent to secure your account", flag: true },
            { text: " immediately." },
          ],
          explain:
            "That code IS the login approval — sharing it with anyone, even 'support,' hands over your account. Real support never asks for your OTP.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "A ৳15,000 transfer from your account was put on temporary hold as it looked unusual. No action needed if this was you — otherwise call the number on your card.",
          isScam: false,
          explain:
            "Calm tone, no link, no OTP request, verification through YOUR card's official number — the legitimate pattern.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New LinkedIn connection",
          lines: [
            "I run a private investment circle and your profile caught my eye — impressive for your age.",
            "I take only a few personal clients. Comfortable starting with ৳20,000 to see the kind of returns I generate?",
          ],
          options: [
            { id: "a", text: "They take your money with no verifiable license or track record", correct: true },
            { id: "b", text: "They share official registration and audited results upfront" },
            { id: "c", text: "They suggest you consult a registered advisor first" },
          ],
          explain:
            "Real fund managers don't cold-message strangers offering 'personal client' slots — flattery plus an upfront deposit is an investment scam.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "y3a", text: "Bank fraud department calling — read us the OTP we just sent to cancel the fraudulent transaction.", isScam: true },
            { id: "y3b", text: "Pathao: Your ride has arrived. Track it live in the app.", isScam: false },
            { id: "y3c", text: "Government relief grant of ৳1,20,000 approved for you! Pay ৳850 file charge to claim.", isScam: true },
            { id: "y3d", text: "Your motorcycle service is due — book a slot on the authorized service centre's official app.", isScam: false },
            { id: "y3e", text: "Education loan waiver scheme closing today — apply with your bKash PIN here.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown (email)",
          text: "Congratulations on clearing our final round! To process your ৳50,000 joining bonus before day one, reply with your bank account details and NID photo today.",
          options: [
            { id: "a", label: "Fake job / advance-fee scam", correct: true },
            { id: "b", label: "Tech support scam" },
            { id: "c", label: "Marketplace scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Real joining bonuses come through official payroll AFTER you join — never via email before day one from an unverified sender. Verify on the company's official HR channel.",
        },
      },
    ],
  },
];
