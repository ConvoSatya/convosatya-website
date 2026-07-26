import type { RoundDef } from "../rounds";

// Bangladesh / Under 18 content. Three rounds, escalating difficulty,
// covering the scams that actually reach a Bangladeshi teenager's phone:
// Free Fire/PUBG diamond login traps, Facebook giveaway phishing, hacked-
// friend bKash requests, flexiload/recharge-code scams, and Facebook
// Marketplace tricks. Same arc as every pool: round 1 (easier, obvious
// tells) → round 2 (medium, believable hacked-friend voice + safe decoys) →
// round 3 (harder, subtler impersonation + more safe decoys).

export const ROUNDS: RoundDef[] = [
  // ── Round 1 — Level Up ────────────────────────────────────────────────────
  {
    number: 1,
    title: "Level Up",
    tagline: "Scams even a first-timer can catch.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "ProGamerBD",
          segments: [
            { text: "Bro I found a site giving 10,000 free Free Fire diamonds, " },
            { text: "just log in with your game account here to claim", flag: true },
            { text: " before they patch it!" },
          ],
          explain:
            "Free diamond 'generators' always want your real game login — that's how the account gets stolen. No outside site can add game currency; only the official app can.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Facebook Giveaway",
          text: "🎉 You've been randomly selected to win a free smartphone! Just click the link and pay ৳100 delivery charge to claim it.",
          isScam: true,
          explain:
            "Real brand giveaways don't message random people out of nowhere, and a 'free' prize never needs your money for delivery. That ৳100 is just to capture your payment details.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Facebook page — Free Recharge",
          lines: [
            "🎁 Grameenphone is giving FREE 10GB data to celebrate an anniversary!",
            "Claim yours here before the offer ends tonight: gp-free-data.win",
          ],
          options: [
            { id: "a", text: "The link asks for your number and OTP, then hijacks your accounts", correct: true },
            { id: "b", text: "The data is added automatically to your number" },
            { id: "c", text: "Grameenphone calls you to confirm the free plan" },
          ],
          explain:
            "That's not Grameenphone's real page — 'free data' offers like this exist to harvest your number and OTP. Real offers appear only inside the official MyGP app.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "b1a", text: "Get 500 free UC now! Just enter your game password here: pubg-freeuc-bd.com", isScam: true },
            { id: "b1b", text: "Your Robi recharge of ৳58 was successful. Enjoy!", isScam: false },
            { id: "b1c", text: "Bro I found a glitch for free skins, DM me your login and I'll set it up!", isScam: true },
            { id: "b1d", text: "Facebook: Your reel just crossed 10K views! Keep posting 🎉", isScam: false },
            { id: "b1e", text: "You've won a free iPhone! Claim in 10 minutes before the offer expires.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Congratulations! You're the lucky winner of a free PS5 🎮 Just click this link and enter your details to claim it before midnight!",
          options: [
            { id: "a", label: "Fake giveaway scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "A surprise prize + a countdown + a link asking for your details is the classic fake giveaway. Contests you never entered don't just find you.",
        },
      },
    ],
  },

  // ── Round 2 — DM Trouble ──────────────────────────────────────────────────
  {
    number: 2,
    title: "DM Trouble",
    tagline: "Your friends, your apps — but is it really them?",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Rafi (bestie)",
          segments: [
            { text: "Hey it's Rafi! My bKash is not working, " },
            { text: "can you Send Money ৳500 to my cousin's number and I'll pay you back tonight", flag: true },
            { text: " — urgent re 🙏" },
          ],
          explain:
            "A friend suddenly asking you to send money to 'someone else's number' is the #1 sign their Facebook or WhatsApp got hacked. Always confirm another way first — call them or ask in person.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Facebook Support",
          text: "Your account will be permanently disabled for copyright violation unless you verify your identity within 24 hours: facebook-appeal-bd.com",
          isScam: true,
          explain:
            "Facebook never messages you to 'verify' through an outside link — appeals happen inside the app. That page exists only to steal your login.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New follower",
          lines: [
            "Hey! Your reels are amazing — I manage models and can get you paid brand deals 💫",
            "Just send a ৳999 onboarding fee and your NID copy to get started!",
          ],
          options: [
            { id: "a", text: "They ask for money and your ID before anything is real", correct: true },
            { id: "b", text: "They set up a real campaign with a signed agreement first" },
            { id: "c", text: "They ask you to involve a parent before going further" },
          ],
          explain:
            "Real agencies never charge you to join or ask for your NID over DM. Upfront 'onboarding fees' are the whole scam.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "b2a", text: "Hey it's me, new number — send ৳300 on bKash real quick? Will explain later.", isScam: true },
            { id: "b2b", text: "bKash: You have received Tk 150.00 from Mom.", isScam: false },
            { id: "b2c", text: "Someone tagged you in a video, click to see who: fb-video-view.net", isScam: true },
            { id: "b2d", text: "Your Instagram streak with Arif is about to end! Open the app to keep it.", isScam: false },
            { id: "b2e", text: "This is Facebook Support — share the 6-digit code we sent to verify your account is safe.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Hi! You've been selected for a ৳25,000 national scholarship. Just pay a ৳499 processing fee to confirm your seat today!",
          options: [
            { id: "a", label: "Fake scholarship scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Investment scam" },
            { id: "d", label: "Romance scam" },
          ],
          explain:
            "Real scholarships never charge a fee to apply or 'confirm a seat.' Any scholarship asking you to pay first is fake.",
        },
      },
    ],
  },

  // ── Round 3 — Final Boss ──────────────────────────────────────────────────
  // Subtler tells + more safe decoys, so "everything is a scam" stops working.
  {
    number: 3,
    title: "Final Boss",
    tagline: "The tricky ones. Trust your gut.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Coach Sir (Team group)",
          segments: [
            { text: "Vai, my phone is giving trouble. Buy a ৳500 flexiload card for the team prize — " },
            { text: "send me a photo of the recharge PIN on the back", flag: true },
            { text: " once you get it, I'll repay you." },
          ],
          explain:
            "Anyone who wants the recharge card's PIN (not the card itself) is running a scam — once they have the code, it's used up and untraceable. Always confirm with the real person face-to-face first.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "School",
          text: "Reminder: Annual sports day practice starts Monday. Timings are on the school notice board and the official school Facebook page. Nothing to pay.",
          isScam: false,
          explain:
            "A normal school circular: no link demanding details, no urgency, no payment. Not every message is a scam — knowing the difference is the skill.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Priya (friend's hacked account)",
          lines: [
            "OMG is this you in this video?? 😳",
            "Link is not opening properly, you have to log in with Facebook again to watch it",
          ],
          options: [
            { id: "a", text: "The 'login' page is fake and steals your password", correct: true },
            { id: "b", text: "The video plays normally with no login needed" },
            { id: "c", text: "Facebook warns you about the video first" },
          ],
          explain:
            "'Log in again to view this' is the oldest Facebook phishing trick — even from a friend's account, because that account is probably already hacked. Never enter your password on a DM link.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "b3a", text: "Your account was accessed from a new device. Verify here immediately: dutch-bangla-secure.net", isScam: true },
            { id: "b3b", text: "Your bKash verification code is 4821. Do not share it with anyone, including agents.", isScam: false },
            { id: "b3c", text: "Bro I'm stuck at the bus stand, my Nagad isn't working — send ৳200 to this new number?", isScam: true },
            { id: "b3d", text: "Your teacher posted new homework on the school's official Facebook group.", isScam: false },
            { id: "b3e", text: "You're our 10,00,000th visitor 🎉 Claim your free iPhone before the timer runs out!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Facebook Marketplace buyer",
          text: "I'll buy your bicycle for ৳4,000! I'm sending the money now — just scan this QR code and enter your bKash PIN to receive it.",
          options: [
            { id: "a", label: "Marketplace / QR scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Scanning a QR and entering your PIN only ever SENDS money — never receives it. 'Scan to receive payment' is the signature Marketplace scam.",
        },
      },
    ],
  },
];
