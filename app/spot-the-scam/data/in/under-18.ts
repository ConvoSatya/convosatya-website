import type { RoundDef } from "../rounds";

// India / Under 18 content. Three rounds, escalating difficulty, covering the
// scams that actually reach an Indian teenager's phone: free game-currency
// (Free Fire diamonds / BGMI UC) login traps, Instagram/WhatsApp giveaway
// phishing, hacked-friend UPI requests, OTP harvesting, fake scholarships,
// and marketplace QR tricks. Same arc as every pool: round 1 (easier, obvious
// tells) → round 2 (medium, believable hacked-friend voice + safe decoys) →
// round 3 (harder, subtler impersonation + more safe decoys, so "everything
// is a scam" stops being a winning strategy).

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
          sender: "ProGamerYT",
          segments: [
            { text: "Bro I found a site giving 10,000 free Free Fire diamonds, " },
            { text: "just log in with your game account here to claim", flag: true },
            { text: " before they patch it!" },
          ],
          explain:
            "Free diamond/UC 'generators' always want your real game login — that's how the account gets stolen. No outside site can add game currency; only the official app can.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Instagram Giveaway",
          text: "🎉 You've been randomly selected to win a free iPhone 15! Just click the link and pay ₹99 delivery charge to claim it.",
          isScam: true,
          explain:
            "Real brand giveaways don't DM random people, and a 'free' prize never needs your card for delivery. The ₹99 is just to capture your payment details.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "WhatsApp forward",
          lines: [
            "🎁 Jio is giving 1 year FREE recharge to celebrate an anniversary!",
            "Claim yours here before the offer ends tonight: jio-free-recharge.win",
          ],
          options: [
            { id: "a", text: "The link asks for your number and OTP, then hijacks your accounts", correct: true },
            { id: "b", text: "The recharge is applied automatically to your number" },
            { id: "c", text: "Jio calls you to confirm the free plan" },
          ],
          explain:
            "That's not Jio's real website — 'free recharge' forwards exist to harvest your number and OTP. Real offers appear only inside the official MyJio app.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "i1a", text: "Get 500 free BGMI UC now! Just enter your game password here: bgmi-freeuc.in", isScam: true },
            { id: "i1b", text: "Your Jio recharge of ₹239 was successful. Enjoy!", isScam: false },
            { id: "i1c", text: "Bro I found a glitch for free skins, DM me your login and I'll set it up!", isScam: true },
            { id: "i1d", text: "Instagram: Your reel just crossed 10K views! Keep posting 🎉", isScam: false },
            { id: "i1e", text: "You've won a free iPhone! Claim in 10 minutes before the offer expires.", isScam: true },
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
          sender: "Rohan (bestie)",
          segments: [
            { text: "Hey it's Rohan! My UPI is not working, " },
            { text: "can you send ₹500 to my cousin's number and I'll pay you back tonight", flag: true },
            { text: " — urgent yaar 🙏" },
          ],
          explain:
            "A friend suddenly asking you to send money to 'someone else's number' is the #1 sign their WhatsApp got hacked. Always confirm another way first — call them or ask in person.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Instagram Support",
          text: "Your account will be permanently disabled for copyright violation unless you verify your identity within 24 hours: instagram-appeal-india.com",
          isScam: true,
          explain:
            "Instagram never DMs you to 'verify' through an outside link — appeals happen inside the app. That page exists only to steal your login.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New follower",
          lines: [
            "Hey! Your reels are amazing — I manage influencers and can get you paid brand deals 💫",
            "Just send a ₹999 onboarding fee and your Aadhaar copy to get started!",
          ],
          options: [
            { id: "a", text: "They ask for money and your ID before anything is real", correct: true },
            { id: "b", text: "They set up a real campaign with a signed agreement first" },
            { id: "c", text: "They ask you to involve a parent before going further" },
          ],
          explain:
            "Real agencies never charge you to join or ask for your Aadhaar over DM. Upfront 'onboarding fees' are the whole scam.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "i2a", text: "Hey it's me, new number — send ₹300 on GPay real quick? Will explain later.", isScam: true },
            { id: "i2b", text: "GPay: You received ₹150 from Mom.", isScam: false },
            { id: "i2c", text: "Someone tagged you in a video, click to see who: insta-video-view.net", isScam: true },
            { id: "i2d", text: "Your Snapchat streak with Aarav is about to end! Open the app to keep it.", isScam: false },
            { id: "i2e", text: "This is WhatsApp Support — share the 6-digit code we sent to verify your account is safe.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Hi! You've been selected for a ₹25,000 national scholarship. Just pay a ₹499 processing fee to confirm your seat today!",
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
          sender: "Coach Sir (Team WhatsApp)",
          segments: [
            { text: "Beta, my phone is giving trouble. Buy a ₹1,000 Google Play card for the team prize — " },
            { text: "send me a photo of the code on the back", flag: true },
            { text: " once you get it, I'll repay you." },
          ],
          explain:
            "Anyone who wants the gift-card CODE (not the card) is running a scam — once they have the code, the money is gone and untraceable. Always confirm with the real person face-to-face first.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "School",
          text: "Reminder: Annual Day practice starts Monday. Timings are on the school notice board and the official school app. Nothing to pay.",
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
            "Link is not opening properly, you have to log in with Instagram again to watch it",
          ],
          options: [
            { id: "a", text: "The 'login' page is fake and steals your password", correct: true },
            { id: "b", text: "The video plays normally with no login needed" },
            { id: "c", text: "Instagram warns you about the video first" },
          ],
          explain:
            "'Log in again to view this' is the oldest Instagram phishing trick — even from a friend's account, because that account is probably already hacked. Never enter your password on a DM link.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "i3a", text: "Your account was accessed from a new device. Verify here immediately: sbi-secure-login.net", isScam: true },
            { id: "i3b", text: "Your UPI verification code is 4821. Do not share it with anyone, including bank staff.", isScam: false },
            { id: "i3c", text: "Yaar I'm stuck at the metro station, my Paytm isn't working — send ₹200 to this new number?", isScam: true },
            { id: "i3d", text: "Your teacher posted new homework on Google Classroom.", isScam: false },
            { id: "i3e", text: "You're our 10,00,000th visitor 🎉 Claim your free iPhone before the timer runs out!", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "OLX buyer",
          text: "I'll buy your bicycle for ₹4,000! I'm sending the money now — just scan this QR code and enter your UPI PIN to receive it.",
          options: [
            { id: "a", label: "Marketplace / QR scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Scanning a QR and entering your PIN only ever SENDS money — never receives it. 'Scan to receive payment' is the signature OLX/marketplace scam.",
        },
      },
    ],
  },
];
