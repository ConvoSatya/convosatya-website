import type { GameStep } from "../types";

// Round content. Each round is a themed set of mini-game steps with escalating
// difficulty and an age/scam focus. The orchestrator walks ROUNDS in order,
// carrying score + streak across them.
//
// Content is US-centric but globally relatable: USD amounts and only widely
// recognized references (Amazon, PayPal, Zelle, USPS, Netflix, Microsoft, IRS,
// Social Security). No country-specific banks, apps, or currency — the scam
// PATTERNS are universal; only the dressing is localized.

export interface RoundDef {
  /** 1-based round number, shown in the HUD + intro. */
  number: number;
  /** Short round name, e.g. "Warm Up". */
  title: string;
  /** One-line hook shown on the round-intro card. */
  tagline: string;
  /** 1–5, drives the difficulty stars on the intro. */
  difficulty: number;
  /** Ordered mini-game steps the player works through. */
  steps: GameStep[];
}

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Warm Up ─────────────────────────────────────────────────────
  // Everyday scams everyone has seen. Builds confidence, teaches the basics.
  {
    number: 1,
    title: "Warm Up",
    tagline: "Everyday scams everyone's seen.",
    difficulty: 1,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown number",
          segments: [
            { text: "Your account has been locked. " },
            { text: "Verify within 10 minutes", flag: true },
            { text: " or it will be permanently closed." },
          ],
          explain:
            "Real banks never put you on a countdown. Manufactured urgency is the #1 scam tell.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "USPS",
          text: "USPS: Your package is on hold due to an unpaid delivery fee of $1.99. Pay within 12 hours or it returns to sender: usps-redelivery.com",
          isScam: true,
          explain:
            "The postal service doesn't text you to collect a small fee through a link, and the countdown is pure pressure. Classic 'smishing' delivery scam.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "“Tech Support”",
          lines: [
            "Hello, this is Microsoft Support. We detected a virus on your PC.",
            "Don't worry — I can remove it for you right now over the phone.",
          ],
          options: [
            { id: "a", text: "They ask you to install remote-access software", correct: true },
            { id: "b", text: "They email you a free official antivirus" },
            { id: "c", text: "They transfer you to a real Microsoft engineer" },
          ],
          explain:
            "The goal is always remote access — once they're in, they control your accounts. Microsoft never cold-calls about viruses.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l1", text: "Your verification code is 458921. Share it with our agent to confirm your identity.", isScam: true },
            { id: "l2", text: "Amazon: Your order #402-118 has shipped. Track it in the app.", isScam: false },
            { id: "l3", text: "URGENT: Click to claim your $10,000 lottery prize now!", isScam: true },
            { id: "l4", text: "Mom, this is my new number. Send $500 fast, I'll explain later.", isScam: true },
            { id: "l5", text: "Your electric bill of $84 is due on the 25th. Pay through the official app.", isScam: false },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "I made $40,000 this month with a guaranteed crypto strategy. Start with just $1,000 and I'll personally guide you. Trust me 📈",
          options: [
            { id: "a", label: "Investment scam", correct: true },
            { id: "b", label: "Lottery scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "Guaranteed returns + a personal 'guide' + an upfront deposit = the investment scam playbook. No real strategy is risk-free.",
        },
      },
    ],
  },

  // ── Round 2 — Money Moves ─────────────────────────────────────────────────
  // Anything that touches your wallet. Payment apps, marketplace, jobs, account
  // verification, refunds — the scams that hit young adults hardest. A notch
  // trickier than Round 1.
  {
    number: 2,
    title: "Money Moves",
    tagline: "Anything that touches your wallet.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "PayPal Service",
          segments: [
            { text: "You have a pending refund of $200. " },
            { text: "Approve the payment request", flag: true },
            { text: " in your app to receive it." },
          ],
          explain:
            "A refund is sent TO you — you never 'approve a request' to receive money. Approving a money request sends YOUR cash straight out.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Marketplace buyer",
          text: "I'll take the couch! I just sent $800 via Zelle, but it shows 'pending business account.' Send back $50 to upgrade my account and it'll release to you.",
          isScam: true,
          explain:
            "There's no 'upgrade fee' to receive Zelle. The 'pending' message is fake — you're being tricked into sending real money for a payment that never existed.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "HR — Remote Jobs",
          lines: [
            "Congrats! You're shortlisted for a $500/day part-time online job.",
            "Just a few simple tasks — you can start today, no interview needed.",
          ],
          options: [
            { id: "a", text: "They ask for a small registration or 'starter kit' fee first", correct: true },
            { id: "b", text: "They schedule a video interview with the team" },
            { id: "c", text: "They email a signed offer letter and company ID" },
          ],
          explain:
            "Legit jobs never charge you to start. The 'easy task' job always ends in a fee you'll never see again.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "m1", text: "Your bank account is locked. Re-verify now or lose access: secure-bank-verify.com", isScam: true },
            { id: "m2", text: "$5 reward credited to your account. Open the app to view your balance.", isScam: false },
            { id: "m3", text: "Your debit card is frozen. Call 1-800-XXX and read back the code we text you to unlock it.", isScam: true },
            { id: "m4", text: "DoorDash: Your order is on the way. Track it live in the app.", isScam: false },
            { id: "m5", text: "You've WON $1,000,000 in the Mega Millions draw! Pay a $450 processing fee to release it.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Online Store Support",
          text: "Our system accidentally refunded you $4,000 instead of $40. Please return the extra $3,960 in gift cards right away or face legal action.",
          options: [
            { id: "a", label: "Refund / overpayment scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "The overpayment never happened — your balance was never credited. No real company asks for a refund back in gift cards.",
        },
      },
    ],
  },

  // ── Round 3 — Trust Games ─────────────────────────────────────────────────
  // Emotional manipulation — romance, pig-butchering, family emergencies. No
  // obvious "bad link"; the danger is the relationship. Hits young adults and
  // seniors. The subtle, harder round.
  {
    number: 3,
    title: "Trust Games",
    tagline: "These won't look like scams.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Daniel ❤️",
          segments: [
            { text: "I wish I could hold you right now. " },
            { text: "My funds are frozen overseas", flag: true },
            { text: " — could you help cover my flight home?" },
          ],
          explain:
            "Endless reasons they can't meet, then a sudden money emergency = romance scam. The feelings are built up precisely to make the ask feel reasonable.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "+1 (unknown)",
          text: "Oh sorry, wrong number! 😊 But you seem really kind. I just moved here and I'm into crypto trading — we should be friends, I could show you sometime!",
          isScam: true,
          explain:
            "A real wrong number ends the chat. Keeping it warm to befriend you, then a crypto mention, is the opening move of a 'pig-butchering' investment scam.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown number",
          lines: [
            "Mom, I dropped my phone in water — texting from a friend's number. It's me!",
            "I'm in a bit of trouble and need $1,500 right now, please 🙏",
          ],
          options: [
            { id: "a", text: "They refuse to take a call and rush you to send money now", correct: true },
            { id: "b", text: "They happily video call to prove it's really them" },
            { id: "c", text: "They tell you to confirm with Dad first" },
          ],
          explain:
            "New number + 'don't call me' + urgent cash is the family-emergency scam. Refusing a call is the whole trick — always verify on the real, known number.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "t1", text: "I can't video call, my camera's broken — but I love you, send me $2,000 for the visa ❤️", isScam: true },
            { id: "t2", text: "Hey, it's Jess from college! Saw your post — congrats on the new job 🎉", isScam: false },
            { id: "t3", text: "Grandma it's me, I'm in jail, please don't tell mom — send bail money fast.", isScam: true },
            { id: "t4", text: "Happy birthday! 🎂 Free this weekend for lunch on me?", isScam: false },
            { id: "t5", text: "We've talked for a week and I trust you completely. Invest with me — guaranteed 30%.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "We've messaged every day for 3 weeks. I'd fly to meet you, but my account is locked. Could you send $5,000 for the ticket? I'll repay you the moment I land ❤️",
          options: [
            { id: "a", label: "Romance scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Lottery scam" },
            { id: "d", label: "Delivery scam" },
          ],
          explain:
            "Fast intimacy, never a real video call, then a money emergency. Romance scammers invest weeks in feelings so the eventual ask feels reasonable.",
        },
      },
    ],
  },

  // ── Round 4 — Impersonators ───────────────────────────────────────────────
  // "I'm an authority — obey me." Boss, bank, IRS, Social Security, tech
  // support. Hits parents and seniors hardest. Hard round.
  {
    number: 4,
    title: "Impersonators",
    tagline: "Someone's pretending to be in charge.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "CEO — David",
          segments: [
            { text: "Stuck in a meeting, need a quick favor. " },
            { text: "Buy 5 gift cards and send me the codes", flag: true },
            { text: ", I'll reimburse you. Keep this between us." },
          ],
          explain:
            "A boss who can't call, needs secret gift cards, and promises to 'reimburse' is an impersonation scam. Real bosses don't buy gift cards by text.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Bank Alert",
          text: "Your account will be SUSPENDED today. Verify now by entering your card number and the code we text you: secure-account-verify.com",
          isScam: true,
          explain:
            "Banks never ask for your card number or a one-time code through a link, and never threaten same-day suspension. The look-alike website confirms it.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "“Bank Fraud Team”",
          lines: [
            "This is your bank's fraud department — we've spotted a suspicious $1,900 charge.",
            "To block it immediately, we just need to verify your identity.",
          ],
          options: [
            { id: "a", text: "They ask for the code that was just sent to your phone", correct: true },
            { id: "b", text: "They freeze the card and ask you to visit a branch" },
            { id: "c", text: "They email you a fraud-dispute form to fill in" },
          ],
          explain:
            "The 'fraud team' that calls and asks for your code IS the fraud. Banks never need that code — it's exactly what authorizes the transfer.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "i1", text: "This is the IRS. Pay $2,000 now or a warrant will be issued for your arrest today.", isScam: true },
            { id: "i2", text: "Your Social Security number has been suspended due to suspicious activity. Press 1 to fix it.", isScam: true },
            { id: "i3", text: "IRS: You can view your tax records anytime at the official irs.gov website.", isScam: false },
            { id: "i4", text: "Windows: a critical update is ready. Install it from Settings → Windows Update.", isScam: false },
            { id: "i5", text: "A warrant has been issued in your name. Settle the fine online now to avoid arrest.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Pop-up alert",
          text: "⚠ WARNING: Your computer is infected! Microsoft has locked your system. Call 1-800-555-0199 and let our technician access your screen to fix it.",
          options: [
            { id: "a", label: "Tech support scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Refund scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Microsoft never puts a phone number in a pop-up or asks to remote into your PC. The moment they're on your screen, they control your accounts.",
        },
      },
    ],
  },

  // ── Round 5 — The Final Test ──────────────────────────────────────────────
  // The hardest tells + genuinely-SAFE decoys to break the "everything is a
  // scam" reflex. Advanced pig-butchering, deepfakes, real bank notices. The
  // boss round, for all ages.
  {
    number: 5,
    title: "The Final Test",
    tagline: "The tricky ones — and is this even a scam?",
    difficulty: 5,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Investment Mentor",
          segments: [
            { text: "Your profit is ready! To withdraw, " },
            { text: "first deposit a 15% release tax", flag: true },
            { text: ", then the full amount unlocks." },
          ],
          explain:
            "Being told to deposit MORE to 'unlock' your own withdrawal is the pig-butchering kill shot. Real platforms deduct fees — they never make you pay to get your money out.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We blocked a $230 charge at an unfamiliar merchant on your card ending 4412. If this wasn't you, call the number on the back of your card. We'll never ask for your PIN or one-time code.",
          isScam: false,
          explain:
            "This is what a REAL bank notice looks like: no link, no deadline, no PIN/code request, and it points to the official number on your card. Not every alarming message is a scam — knowing the difference is the skill.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (video call)",
          lines: [
            "You get a video call that looks and sounds exactly like your son.",
            "He says he's been in an accident and needs money sent right now.",
          ],
          options: [
            { id: "a", text: "He pressures you to send money now, with no callback", correct: true },
            { id: "b", text: "He calmly gives you time to call him back and confirm" },
            { id: "c", text: "He offers to come home first and sort it out" },
          ],
          explain:
            "AI can now fake a familiar face and voice live — a video call is no longer proof. A deepfake scammer always rushes you to pay now and resists any callback. Verify on a known number.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "f1", text: "Your Netflix membership is on hold. Reactivate here: netfllix-billing.com", isScam: true },
            { id: "f2", text: "Amazon: your refund of $12 has been credited to your original payment method.", isScam: false },
            { id: "f3", text: "Final notice: your email will be deleted. Renew now via this link to keep it.", isScam: true },
            { id: "f4", text: "Your login code is 8842. Do not share it with anyone, including bank staff.", isScam: false },
            { id: "f5", text: "Congratulations! You're our 1,000,000th visitor 🎉 Claim your free iPhone now!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Oops, wrong number sorry 😅 ...you seem lovely though! I trade crypto and made great returns this month — happy to mentor you if you're ever curious.",
          options: [
            { id: "a", label: "Pig-butchering (long-con investment)", correct: true },
            { id: "b", label: "Delivery scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "A 'wrong number' that turns warm and pivots to crypto mentoring is pig-butchering — they build trust for weeks before the investment ask. The slowest, most convincing con of all.",
        },
      },
    ],
  },
];

/** Total number of rounds currently authored. */
export const ROUND_COUNT = ROUNDS.length;
