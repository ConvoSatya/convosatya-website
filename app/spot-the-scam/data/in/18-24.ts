import type { RoundDef } from "../rounds";

// India / 18-24 content. Three rounds, escalating difficulty, covering the
// scams that hit students and young professionals: Telegram "task" jobs and
// registration-fee job offers, instant-loan-app traps, rental token scams,
// income-tax refund phishing, dating-app trading pitches (pig-butchering),
// and OTP/net-banking phishing. Same arc: round 1 (easier) → round 2 (medium
// + safe decoys) → round 3 (harder, subtler impersonation + more decoys).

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
          sender: "HR — WorkFromHome Jobs",
          segments: [
            { text: "Congratulations! You're selected for our ₹35,000/month online role. " },
            { text: "Pay a refundable ₹1,500 registration fee to activate your ID", flag: true },
            { text: " and start today." },
          ],
          explain:
            "No real employer charges you to start a job. The 'refundable registration fee' IS the scam — once paid, the 'HR' disappears.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Flat owner (listing site)",
          text: "The 2BHK is available! Many people are asking — transfer a ₹5,000 token via UPI right now to block it. You can visit after booking.",
          isScam: true,
          explain:
            "Pressure to pay a token BEFORE seeing the flat, with 'many people are asking' urgency, is the fake-rental playbook. Never pay for a flat you haven't visited or verified.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Telegram — Part Time Jobs",
          lines: [
            "Earn ₹3,000-5,000 daily by liking YouTube videos! We even prepaid your first task — check your account, ₹150 already credited!",
            "For the next high-paying task, you just need to add ₹2,000 to your task wallet first.",
          ],
          options: [
            { id: "a", text: "Once you deposit, the 'wallet' can never be withdrawn again", correct: true },
            { id: "b", text: "You keep earning ₹150 per task with no deposit ever needed" },
            { id: "c", text: "They send a formal offer letter for a real job" },
          ],
          explain:
            "The small real payout first is bait — the moment you 'top up the task wallet,' withdrawals get blocked behind endless fees. That's the Telegram task scam end-to-end.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "j1a", text: "Instant ₹50,000 loan, no documents, approved in 5 minutes! Just pay ₹999 processing fee first.", isScam: true },
            { id: "j1b", text: "GPay: Your rent payment of ₹12,000 to Sharma Uncle was successful.", isScam: false },
            { id: "j1c", text: "Selling 2 concert tickets below price, GPay me first and I'll WhatsApp the tickets right after!", isScam: true },
            { id: "j1d", text: "Your semester results are published on the official university website.", isScam: false },
            { id: "j1e", text: "KBC lucky draw: your number won ₹25,00,000! Pay ₹4,500 processing charge to release it.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown (WhatsApp)",
          text: "We saw your resume on a job portal. You're shortlisted for a ₹40,000/month data entry role — pay ₹799 for your offer letter and joining kit today!",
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

  // ── Round 2 — Paisa Problems ──────────────────────────────────────────────
  {
    number: 2,
    title: "Paisa Problems",
    tagline: "Money, matches, and 'easy returns.'",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Income Tax Dept (SMS)",
          segments: [
            { text: "Your income tax refund of ₹12,480 is approved. " },
            { text: "Confirm your bank account number and IFSC on this link", flag: true },
            { text: " to receive it within 24 hours." },
          ],
          explain:
            "The Income Tax Department never sends refund links by SMS — refunds go automatically to the account in your ITR. The link is phishing for your bank details.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "HDFC Bank",
          text: "We blocked a ₹8,300 charge at an unfamiliar merchant on your card ending 4412. If this wasn't you, call the number on the back of your card. We never ask for your PIN or OTP.",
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
            "By the way, my uncle taught me crypto trading — I made ₹80,000 last month. Want me to guide you? Even ₹5,000 is enough to start.",
          ],
          options: [
            { id: "a", text: "They guide you to deposit on a fake platform they control", correct: true },
            { id: "b", text: "They suggest meeting in person before any money talk" },
            { id: "c", text: "They recommend a SEBI-registered broker instead" },
          ],
          explain:
            "Weeks of warmth, then a 'guaranteed' trading platform pitch — that's pig-butchering. The platform shows fake profits until you try to withdraw.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "j2a", text: "Electricity officer: Your bill is unpaid, power disconnects tonight 9:30 PM. Call immediately to avoid it.", isScam: true },
            { id: "j2b", text: "PhonePe: You received ₹250 from Aditi.", isScam: false },
            { id: "j2c", text: "Check your free credit score anytime on the official CIBIL website.", isScam: false },
            { id: "j2d", text: "HR here — before the interview, share your Aadhaar, PAN and a ₹500 verification fee.", isScam: true },
            { id: "j2e", text: "Your gym membership auto-renews on the 1st, as usual.", isScam: false },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown caller",
          text: "Sir, your bank KYC is expiring today. Your account will be frozen — just share your net banking user ID and the OTP we send to keep it active.",
          options: [
            { id: "a", label: "KYC / OTP phishing scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Marketplace scam" },
          ],
          explain:
            "Banks never do KYC by phone or need your OTP — that OTP is what authorizes the scammer's login. KYC happens in-branch or inside the official app only.",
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
          sender: "Paytm Support (chat)",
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
          text: "A ₹15,000 transfer from your account was put on temporary hold as it looked unusual. No action needed if this was you — otherwise call the number on your card.",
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
            "I run a private wealth fund and your profile caught my eye — impressive for your age.",
            "I take only a few personal clients. Comfortable starting with ₹20,000 to see the kind of returns I generate?",
          ],
          options: [
            { id: "a", text: "They take your money with no verifiable license or track record", correct: true },
            { id: "b", text: "They share SEBI registration and audited results upfront" },
            { id: "c", text: "They suggest you consult a registered advisor first" },
          ],
          explain:
            "Real fund managers don't cold-DM strangers offering 'personal client' slots — flattery plus an upfront deposit is an investment scam.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "j3a", text: "Bank fraud department calling — read us the OTP we just sent to cancel the fraudulent transaction.", isScam: true },
            { id: "j3b", text: "Swiggy: Your order is out for delivery. Track it live in the app.", isScam: false },
            { id: "j3c", text: "PM Yojana grant of ₹1,20,000 approved for you! Pay ₹850 file charge to claim.", isScam: true },
            { id: "j3d", text: "Your bike service is due — book a slot on the authorized service centre's official app.", isScam: false },
            { id: "j3e", text: "Education loan waiver scheme closing today — apply with your net banking password here.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown (email)",
          text: "Congratulations on clearing our final round! To process your ₹50,000 joining bonus before day one, reply with your bank account details and a cancelled cheque photo today.",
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
