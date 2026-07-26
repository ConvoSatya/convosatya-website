import type { RoundDef } from "../rounds";

// India / 60-plus content. Three rounds, escalating difficulty, covering the
// scams built specifically to target Indian seniors: the grandparent scam,
// pension/bank KYC phishing, tech-support pop-ups, "digital arrest" police
// impersonation, lottery/KBC fee scams, and AI voice/video-clone family
// emergencies. Same arc: round 1 (easier) → round 2 (medium + safe decoys) →
// round 3 (harder, subtler impersonation + more decoys, so "everything is a
// scam" stops being a winning strategy).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Golden Years, Sharp Eyes ────────────────────────────────────
  {
    number: 1,
    title: "Golden Years, Sharp Eyes",
    tagline: "The scams built to target seniors.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown (text, claims grandchild)",
          segments: [
            { text: "Dadi/Dada, it's me, I'm in trouble. " },
            { text: "Please send ₹10,000 to this account and don't tell Mummy or Papa", flag: true },
            { text: ", I'll explain everything soon." },
          ],
          explain:
            "'Don't tell the family' plus an urgent money request is the classic grandparent scam — always call your grandchild or another family member directly to confirm before sending anything.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Pension Office",
          text: "Your monthly pension statement is now available to view by logging into your account directly at the official Jeevan Pramaan portal.",
          isScam: false,
          explain:
            "A safe notice that tells you to go to the official site yourself, with no link to click and no urgency — that's the real pattern.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "'Microsoft Support' (pop-up)",
          lines: [
            "⚠ WARNING: Your computer has a virus and your bank information may be at risk!",
            "Call this number immediately for a certified technician to fix it for free.",
          ],
          options: [
            { id: "a", text: "They ask you to install remote-access software so they can 'fix' it", correct: true },
            { id: "b", text: "They direct you to the Microsoft website for a real scan" },
            { id: "c", text: "They tell you to simply restart your computer" },
          ],
          explain:
            "Microsoft never puts a phone number in a pop-up warning. The goal is always remote access to your computer — once they're in, they can see and take everything.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "e1a", text: "Your monthly medicine reminder from your regular pharmacy, as usual.", isScam: false },
            { id: "e1b", text: "Congratulations! You've won the KBC lucky draw — just pay the taxes and fees first to claim your ₹25,00,000 prize.", isScam: true },
            { id: "e1c", text: "This is the Pension Office — your account has been suspended due to fraud, press 1 now to fix it.", isScam: true },
            { id: "e1d", text: "Your bank passbook can be updated anytime by visiting your branch, as usual.", isScam: false },
            { id: "e1e", text: "You've been selected for a free health checkup device — just confirm your Aadhaar number to receive it.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown caller",
          text: "This is Income Tax Department. You have unpaid taxes and a warrant is being issued for your arrest today unless you pay immediately using gift cards.",
          options: [
            { id: "a", label: "Tax department impersonation scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "The real Income Tax Department never calls demanding immediate payment by gift card or threatens same-day arrest — that pressure and payment method is always a scam.",
        },
      },
    ],
  },

  // ── Round 2 — Trust, But Verify ───────────────────────────────────────────
  {
    number: 2,
    title: "Trust, But Verify",
    tagline: "The ones that sound just believable enough.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown (claims to be a lawyer)",
          segments: [
            { text: "I'm calling on behalf of your grandson, who was in an accident and is at the police station. " },
            { text: "He needs ₹50,000 for bail, please transfer it today and don't call his parents yet", flag: true },
            { text: ", he's embarrassed and asked for privacy." },
          ],
          explain:
            "A stranger asking for secrecy and immediate bail money is a scripted scam — real bail and legal processes never ask you to keep it from family or transfer money to an unfamiliar account.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "We placed a hold on a ₹4,100 charge that looked unusual. If this was you, no action is needed — if not, call the number on the back of your card.",
          isScam: false,
          explain:
            "No link, no urgency, and it routes you to your own card's number. This is exactly what a legitimate fraud alert should look like.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "'Romance' match (matrimony/dating site)",
          lines: [
            "I feel so lucky to have found you — I've never connected with anyone like this.",
            "My business shipment is stuck in customs overseas — could you help with the ₹30,000 release fee? I'll pay you back the moment it clears.",
          ],
          options: [
            { id: "a", text: "They ask for money for a vague 'customs fee' with no proof", correct: true },
            { id: "b", text: "They offer to meet in person before ever discussing money" },
            { id: "c", text: "They introduce you to their family over video call first" },
          ],
          explain:
            "Endless affection followed by a sudden overseas 'fee' is the romance scam playbook — genuine partners don't ask new acquaintances to wire money for business problems.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "e2a", text: "Your electricity bill was auto-paid successfully this month, as usual.", isScam: false },
            { id: "e2b", text: "This is your bank — your pension will be cancelled unless you verify your Aadhaar number by phone right now.", isScam: true },
            { id: "e2c", text: "You've qualified for a free hearing-aid trial — just confirm your Aadhaar number to schedule it.", isScam: true },
            { id: "e2d", text: "Your pharmacy sent a routine reminder that your annual checkup is due.", isScam: false },
            { id: "e2e", text: "Congratulations, you've won a free Char Dham yatra package — just pay a small booking fee to reserve your spot!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is your bank's security team. We detected fraud on your account — please read us the OTP we just sent so we can stop the transaction.",
          options: [
            { id: "a", label: "Bank / OTP phishing scam", correct: true },
            { id: "b", label: "Investment scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "That OTP is what actually authorizes a transaction — reading it to anyone, even someone claiming to be 'the bank,' hands your money straight to them.",
        },
      },
    ],
  },

  // ── Round 3 — The Final Test ──────────────────────────────────────────────
  // Subtler tells + more safe decoys, same arc as every pool's round 3.
  {
    number: 3,
    title: "The Final Test",
    tagline: "The most convincing ones — slow down before you act.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Unknown (voice sounds exactly like grandchild)",
          segments: [
            { text: "Dadi, it's me, I'm okay but I'm scared. " },
            { text: "I need you to buy gift cards and read me the codes over the phone right now", flag: true },
            { text: ", please hurry and don't hang up." },
          ],
          explain:
            "AI can now clone a familiar voice convincingly. Wanting gift card CODES read aloud, combined with 'don't hang up,' is the unmistakable tell — hang up and call your family member's real number to check.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your Bank",
          text: "This is a reminder that your automatic bill payment was processed as scheduled this month. No action needed.",
          isScam: false,
          explain:
            "A calm, routine confirmation with nothing to click and nothing urgent — the kind of message that's genuinely safe.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Unknown (claims to be police, video call)",
          lines: [
            "This is Inspector Sharma from the Cyber Crime branch.",
            "Your Aadhaar was used in a money-laundering case — to avoid arrest today, you need to withdraw your savings and deposit them into a 'protected' RBI account we'll direct you to.",
          ],
          options: [
            { id: "a", text: "They direct you to withdraw and move cash under threat of arrest", correct: true },
            { id: "b", text: "They mail you an official court summons instead" },
            { id: "c", text: "They tell you to contact a lawyer before doing anything" },
          ],
          explain:
            "This is the 'digital arrest' scam — real police never conduct investigations over video call or ask you to transfer money to 'protect' it. Hang up and visit your local police station in person.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "e3a", text: "Your pension direct deposit posted on schedule this month.", isScam: false },
            { id: "e3b", text: "This is Google Support — your account has been compromised, please provide your password to secure it immediately.", isScam: true },
            { id: "e3c", text: "Your annual eye checkup reminder from your regular doctor's clinic.", isScam: false },
            { id: "e3d", text: "You've been pre-selected for a reverse mortgage with zero fees — call now, this offer expires today.", isScam: true },
            { id: "e3e", text: "This is your bank's fraud department — we need you to move your money to a new 'safe' account we'll set up for you.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown",
          text: "This is Amazon security. Someone tried to buy ₹1,20,000 in electronics using your account. To reverse the charge, we need remote access to your computer to confirm your identity.",
          options: [
            { id: "a", label: "Tech support / remote-access scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Job scam" },
          ],
          explain:
            "No real company ever needs remote access to your computer to 'reverse a charge' — the moment they're in, they can see and take everything, including your bank accounts.",
        },
      },
    ],
  },
];
