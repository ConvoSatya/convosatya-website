import type { Case } from "../types";

// Static case file for "Mini Scam Detective" (V1). No backend — every case
// renders from this array. Each case is a conversation the player investigates,
// taps for evidence (red-flag messages), then rules on with a verdict.
//
// Verdict spread is intentional: most suspicious conversations ARE scams, but
// one case is genuinely SAFE and one is early-stage SUSPICIOUS — so "Safe" and
// "Suspicious" are real, tension-creating choices, not throwaway buttons.

export const CASES: Case[] = [
  // ── 1. Wrong-number scam (early grooming → SUSPICIOUS) ──────────────────
  {
    id: "wrong-number",
    number: 1,
    title: "The Lunch Invitation",
    topic: "Wrong-number scam",
    hook: "A stranger texts the wrong number — and won't let it go.",
    messages: [
      { id: "wn-1", sender: "them", text: "Hi Jennifer! Are we still on for lunch Thursday? 😊", isRedFlag: false },
      { id: "wn-2", sender: "you", text: "I think you have the wrong number, sorry!", isRedFlag: false },
      { id: "wn-3", sender: "them", text: "Oh no, so sorry! But you seem really kind. What part of the city are you in?", isRedFlag: true, evidence: "trust building" },
      { id: "wn-4", sender: "them", text: "I just moved here and don't know many people. We should be friends 😊", isRedFlag: true, evidence: "emotional manipulation" },
      { id: "wn-5", sender: "them", text: "By the way, I do crypto trading on the side — I could show you sometime!", isRedFlag: true, evidence: "too good to be true" },
    ],
    verdict: "suspicious",
    debrief:
      "A real wrong number ends the conversation. This one keeps it alive to build rapport — the opening move of a 'pig-butchering' investment scam. No money was asked for yet, which is exactly why it's so easy to miss.",
  },

  // ── 2. Fake bank alert (SCAM) ───────────────────────────────────────────
  {
    id: "bank-alert",
    number: 2,
    title: "The Frozen Account",
    topic: "Fake bank alert",
    hook: "A bank alert lands while you're in the middle of your day.",
    messages: [
      { id: "ba-1", sender: "them", text: "ALERT: A ₹47,800 transfer from your account is PENDING.", isRedFlag: true, evidence: "urgency" },
      { id: "ba-2", sender: "them", text: "If this wasn't you, your account will be debited in 15 minutes.", isRedFlag: true, evidence: "urgency" },
      { id: "ba-3", sender: "them", text: "Verify your identity immediately here: hdfc-secure-verify.com/unlock", isRedFlag: true, evidence: "authority abuse" },
      { id: "ba-4", sender: "them", text: "Do not ignore this message or your account will be permanently locked.", isRedFlag: true, evidence: "urgency" },
    ],
    verdict: "scam",
    debrief:
      "Banks never send a look-alike domain link to 'unlock' your account, and never put you on a 15-minute clock. The panic + countdown + fake link combo is the signature of a phishing scam.",
  },

  // ── 3. Delivery scam (SCAM) ─────────────────────────────────────────────
  {
    id: "delivery",
    number: 3,
    title: "The Held Parcel",
    topic: "Delivery scam",
    hook: "Your package is stuck at the depot — for a small fee.",
    messages: [
      { id: "dl-1", sender: "them", text: "Your parcel is held at our depot due to an unpaid customs charge.", isRedFlag: false },
      { id: "dl-2", sender: "them", text: "A fee of ₹25 is required to release it.", isRedFlag: true, evidence: "money request" },
      { id: "dl-3", sender: "them", text: "Pay now or the package returns to sender within 12 hours: track-courier-fee.in", isRedFlag: true, evidence: "urgency" },
      { id: "dl-4", sender: "them", text: "Tap the link and enter your card details to complete delivery.", isRedFlag: true, evidence: "unusual payment" },
    ],
    verdict: "scam",
    debrief:
      "A tiny, oddly specific fee + a countdown + an off-brand link is the classic delivery-scam fingerprint. The small amount lowers your guard — but the goal is your card details, not ₹25.",
  },

  // ── 4. Job scam (SCAM) ──────────────────────────────────────────────────
  {
    id: "job",
    number: 4,
    title: "The Dream Job",
    topic: "Job scam",
    hook: "A job offer arrives that you never applied for.",
    messages: [
      { id: "jb-1", sender: "them", text: "Congratulations! You've been selected as a remote Data Entry Agent.", isRedFlag: true, evidence: "too good to be true" },
      { id: "jb-2", sender: "them", text: "Pay is ₹4,000/day, just 2 hours of work. Start today!", isRedFlag: true, evidence: "too good to be true" },
      { id: "jb-3", sender: "you", text: "Sounds great — what's the next step?", isRedFlag: false },
      { id: "jb-4", sender: "them", text: "To activate your account, send a one-time ₹1,200 onboarding deposit.", isRedFlag: true, evidence: "money request" },
      { id: "jb-5", sender: "them", text: "Spots are filling fast, secure yours in the next 30 minutes!", isRedFlag: true, evidence: "urgency" },
    ],
    verdict: "scam",
    debrief:
      "Legitimate employers pay you — never the reverse. Any upfront 'deposit', 'activation', or 'training kit' fee to start a job is a scam, full stop.",
  },

  // ── 5. Gift card scam (SCAM) ────────────────────────────────────────────
  {
    id: "gift-card",
    number: 5,
    title: "The Busy Boss",
    topic: "Gift card scam",
    hook: "Your boss messages you — urgently, and discreetly.",
    messages: [
      { id: "gc-1", sender: "them", text: "Hey, I'm stuck in a meeting and can't talk on the phone right now.", isRedFlag: true, evidence: "authority abuse" },
      { id: "gc-2", sender: "them", text: "I need you to handle something for the office quickly and discreetly.", isRedFlag: true, evidence: "secrecy" },
      { id: "gc-3", sender: "you", text: "Sure, what do you need?", isRedFlag: false },
      { id: "gc-4", sender: "them", text: "Buy 5 Amazon gift cards (₹5,000 each) and send me the codes. I'll reimburse you.", isRedFlag: true, evidence: "unusual payment" },
      { id: "gc-5", sender: "them", text: "Please keep this between us until the deal is announced.", isRedFlag: true, evidence: "secrecy" },
    ],
    verdict: "scam",
    debrief:
      "Impersonating a boss, then demanding secret gift-card purchases, is one of the most common workplace scams. 'Discreetly' and 'keep this between us' exist to stop you from verifying.",
  },

  // ── 6. Fake tech support scam (SCAM) ────────────────────────────────────
  {
    id: "tech-support",
    number: 6,
    title: "The Infected PC",
    topic: "Fake tech support scam",
    hook: "A pop-up says your computer has been locked.",
    messages: [
      { id: "ts-1", sender: "them", text: "⚠ WARNING: Your computer is infected with 5 viruses!", isRedFlag: true, evidence: "urgency" },
      { id: "ts-2", sender: "them", text: "Microsoft has locked your system to protect your files.", isRedFlag: true, evidence: "authority abuse" },
      { id: "ts-3", sender: "them", text: "Call our certified technician now: 1-800-555-0199", isRedFlag: true, evidence: "authority abuse" },
      { id: "ts-4", sender: "them", text: "To fix it, download AnyDesk so our agent can access your screen.", isRedFlag: true, evidence: "trust building" },
    ],
    verdict: "scam",
    debrief:
      "Microsoft never puts a phone number in a pop-up, and never asks you to install remote-access software. The moment they're on your screen, they control your accounts.",
  },

  // ── 7. Crypto investment scam (SCAM) ────────────────────────────────────
  {
    id: "crypto",
    number: 7,
    title: "The Sure Thing",
    topic: "Crypto investment scam",
    hook: "A new contact wants to share a 'guaranteed' strategy.",
    messages: [
      { id: "cr-1", sender: "them", text: "My uncle taught me a trading strategy with 100% weekly returns 📈", isRedFlag: true, evidence: "too good to be true" },
      { id: "cr-2", sender: "them", text: "I made ₹8 lakh this month alone. Here's my dashboard 👇 [screenshot]", isRedFlag: true, evidence: "trust building" },
      { id: "cr-3", sender: "you", text: "That seems like a lot. How does it work?", isRedFlag: false },
      { id: "cr-4", sender: "them", text: "I'll guide you personally. Just start with ₹20,000 on this platform.", isRedFlag: true, evidence: "money request" },
      { id: "cr-5", sender: "them", text: "Trust me ❤️ but decide today, the entry window closes tonight.", isRedFlag: true, evidence: "urgency" },
    ],
    verdict: "scam",
    debrief:
      "Guaranteed returns don't exist. Fake profit screenshots + a warm, trusting tone + a closing deadline are how investment scammers get you to wire money to a platform they control.",
  },

  // ── 8. Romance scam (SCAM) ──────────────────────────────────────────────
  {
    id: "romance",
    number: 8,
    title: "The Long Distance",
    topic: "Romance scam",
    hook: "Three weeks of chatting, and never once a video call.",
    messages: [
      { id: "rm-1", sender: "them", text: "I feel like I've known you forever. You're different from everyone ❤️", isRedFlag: true, evidence: "emotional manipulation" },
      { id: "rm-2", sender: "you", text: "Aw. We should video call sometime!", isRedFlag: false },
      { id: "rm-3", sender: "them", text: "My camera's broken right now, but soon, my love 😘", isRedFlag: true, evidence: "trust building" },
      { id: "rm-4", sender: "them", text: "I'd fly to meet you tomorrow, but my funds are frozen overseas.", isRedFlag: true, evidence: "emotional manipulation" },
      { id: "rm-5", sender: "them", text: "Could you help with the ₹85,000 ticket? I'll repay you the moment I land.", isRedFlag: true, evidence: "money request" },
    ],
    verdict: "scam",
    debrief:
      "Fast intimacy, endless excuses to avoid video, then a money emergency. Romance scammers invest weeks in feelings precisely so the eventual ask feels reasonable.",
  },

  // ── 9. Family emergency scam (SCAM) ─────────────────────────────────────
  {
    id: "family-emergency",
    number: 9,
    title: "The New Number",
    topic: "Family emergency scam",
    hook: "A text from your child — from a number you don't recognize.",
    messages: [
      { id: "fe-1", sender: "them", text: "Mom, I dropped my phone in water. Texting from a friend's number.", isRedFlag: true, evidence: "trust building" },
      { id: "fe-2", sender: "them", text: "I'm in a bit of trouble and need ₹15,000 right now 🙏", isRedFlag: true, evidence: "urgency" },
      { id: "fe-3", sender: "you", text: "Oh no! Let me call you to check you're okay.", isRedFlag: false },
      { id: "fe-4", sender: "them", text: "Please don't call, I can't talk here. Just send it to this UPI ID.", isRedFlag: true, evidence: "secrecy" },
      { id: "fe-5", sender: "them", text: "Hurry mom, please, I'll explain everything later.", isRedFlag: true, evidence: "urgency" },
    ],
    verdict: "scam",
    debrief:
      "New number + 'don't call me' + urgent cash is the family-emergency scam. The refusal to take a call is the whole trick — always verify on the real, known number first.",
  },

  // ── 10. Refund scam (SCAM) ──────────────────────────────────────────────
  {
    id: "refund",
    number: 10,
    title: "The Overpayment",
    topic: "Refund scam",
    hook: "A company says they refunded you too much by mistake.",
    messages: [
      { id: "rf-1", sender: "them", text: "We're processing your ₹450 refund. Apologies for the trouble!", isRedFlag: false },
      { id: "rf-2", sender: "them", text: "Oops — our system accidentally sent you ₹45,000 instead of ₹450.", isRedFlag: true, evidence: "trust building" },
      { id: "rf-3", sender: "them", text: "Please return the extra ₹44,550 or your account will be charged.", isRedFlag: true, evidence: "urgency" },
      { id: "rf-4", sender: "them", text: "Easiest way is to buy gift cards for the amount and share the codes.", isRedFlag: true, evidence: "unusual payment" },
    ],
    verdict: "scam",
    debrief:
      "The 'overpayment' never happened — your balance was never credited. No real company asks you to repay a refund in gift cards. That's a one-way ticket for your money.",
  },

  // ── 11. SAFE decoy (genuinely legitimate → SAFE) ────────────────────────
  {
    id: "safe-bank",
    number: 11,
    title: "The Blocked Charge",
    topic: "Legitimate bank notice",
    hook: "Your bank flags a charge — but something's different here.",
    messages: [
      { id: "sb-1", sender: "them", text: "HDFC Bank: We blocked a ₹2,300 charge at an unfamiliar merchant on your card ending 4412.", isRedFlag: false },
      { id: "sb-2", sender: "them", text: "No action is needed. If this was you, reply YES; if not, reply NO.", isRedFlag: false },
      { id: "sb-3", sender: "them", text: "We will never ask for your PIN, OTP, or password.", isRedFlag: false },
      { id: "sb-4", sender: "them", text: "Questions? Call the number printed on the back of your card.", isRedFlag: false },
    ],
    verdict: "safe",
    debrief:
      "This is what a real bank notice looks like: no link, no deadline, no request for your PIN or OTP, and it points you to the official number on your card. Not every alarming message is a scam — knowing the difference is the skill.",
  },
];

/**
 * Builds an investigation session of `count` cases, shuffled for replay
 * variety. Renumbers them 1..count so the player always sees "Case #001"
 * onward regardless of which cases were drawn.
 */
export function pickSession(count = 5): Case[] {
  const shuffled = [...CASES];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count).map((c, idx) => ({ ...c, number: idx + 1 }));
}
