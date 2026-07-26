import type { RoundDef } from "../rounds";

// US / Under 18 content. SIX rounds = exactly two 3-round SETS (see
// content-registry.ts's maxSets: 2 for this pool):
//   Set A — rounds 1-3 ("Level Up" / "DM Trouble" / "Final Boss"), the
//     player's first play.
//   Set B — rounds 4-6 ("New Loot" / "Group Chat" / "Boss Round"), loaded on
//     "Play One More Set" after Set A. Completely different scenarios from
//     Set A — nothing repeats. After Set B, the challenge ends for good.
//
// Both sets cover the same ground — scams that actually show up in a US
// teenager's DMs: gaming currency scams, fake giveaways, Instagram/TikTok/
// Discord/Snapchat phishing, hacked-friend money requests, verification/
// password-reset phishing, OTP requests, Cash App/Venmo/Zelle scams, fake
// scholarships, and marketplace scams — with the same difficulty arc each
// time: round 1 (easier, obvious tells) → round 2 (medium, hacked-friend
// voice + a safe decoy) → round 3 (harder, subtler impersonation + more safe
// decoys, so "everything is a scam" stops being a winning strategy).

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
          sender: "xXProGamerXx",
          segments: [
            { text: "Yo I found a site giving out 10,000 free V-Bucks, " },
            { text: "just log in with your Fortnite account here to claim", flag: true },
            { text: " before they patch it!" },
          ],
          explain:
            "Free V-Bucks or Robux 'generators' always want you to log in on their site — that's how they steal the account. No site can hand out free game currency; only the official app can.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Instagram Giveaway",
          text: "🎉 You've been randomly selected to win a free iPhone 15! Just click the link and pay $4.99 for shipping to claim it.",
          isScam: true,
          explain:
            "Real brand giveaways don't DM random people out of nowhere, and a 'free' prize never needs your card for shipping. That $4.99 is just to get your payment info.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Free Nitro Bot",
          lines: [
            "🎁 You've been gifted 3 months of Discord Nitro for free!",
            "Just verify your account here to claim it: discocd-nitro.gift",
          ],
          options: [
            { id: "a", text: "The link asks you to log in, then steals your account", correct: true },
            { id: "b", text: "Discord emails you an official redeem code instead" },
            { id: "c", text: "You get Nitro automatically with no login needed" },
          ],
          explain:
            "That's not discord.com — it's a look-alike domain built to steal your login. Real Nitro gifts show up inside Discord itself; you never 'verify' on an outside link.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l1a", text: "Get 100 free Robux now! Just enter your Roblox password here: robux-free.com", isScam: true },
            { id: "l1b", text: "Your Fortnite Battle Pass unlocked a new skin. Open the game to check it out.", isScam: false },
            { id: "l1c", text: "OMG I found a glitch for infinite skins, DM me your login and I'll set it up!", isScam: true },
            { id: "l1d", text: "TikTok: Your video just hit 10K likes! Keep posting 🎉", isScam: false },
            { id: "l1e", text: "You've won a free PS5! Click here to claim before it expires in 10 minutes.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Congrats! You're our lucky winner of a free Nintendo Switch 🎮 Just click this link and enter your info to claim it before midnight!",
          options: [
            { id: "a", label: "Fake giveaway scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "A surprise prize + a countdown + a link asking for your info is the classic fake giveaway. Real contests you didn't enter don't just find you.",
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
          sender: "Jake (bestie)",
          segments: [
            { text: "Hey it's Jake! My Cash App's glitching, " },
            { text: "can you send $50 to my friend's account and I'll Venmo you back tonight", flag: true },
            { text: " — I really need it rn 🙏" },
          ],
          explain:
            "A friend suddenly asking you to send money to 'someone else's account' is the #1 sign their account got hacked. Always confirm a different way first — call them or ask in person.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Instagram Support",
          text: "Your account will be permanently disabled for copyright violation unless you verify your identity within 24 hours: instagram-appeals-form.com",
          isScam: true,
          explain:
            "Instagram never DMs you to 'verify' through an outside link — appeals always happen inside the app. This page exists only to steal your login.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New follower",
          lines: [
            "Hey! I really like your posts — I work with a talent agency and think you'd be perfect for a paid gig 💫",
            "Just need you to send a copy of your ID and a small fee to cover portfolio prep!",
          ],
          options: [
            { id: "a", text: "They ask for your ID and money before anything is real", correct: true },
            { id: "b", text: "They set up an actual photoshoot with a signed contract first" },
            { id: "c", text: "They ask you to loop in a parent before going further" },
          ],
          explain:
            "Legit agencies never charge you upfront or ask for ID over DM. This is a common scam that targets teens through social media 'scouting.'",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l2a", text: "Hey it's me, new number — can you send $20 on Venmo real quick?", isScam: true },
            { id: "l2b", text: "Zelle: You received $15.00 from Mom Johnson.", isScam: false },
            { id: "l2c", text: "Someone tagged you in a video, click to see who: tiktok-video-view.net", isScam: true },
            { id: "l2d", text: "Your Snapchat streak with Alex is about to end! Open the app to keep it.", isScam: false },
            { id: "l2e", text: "This is Discord Support — we need your password to verify your account isn't compromised.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Hi! Based on your profile you qualify for a $2,000 scholarship. Just pay a small $25 processing fee to lock in your spot!",
          options: [
            { id: "a", label: "Fake scholarship scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Investment scam" },
            { id: "d", label: "Romance scam" },
          ],
          explain:
            "Real scholarships never charge a fee to apply or 'lock in' a spot. Any scholarship that asks you to pay first is fake.",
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
          sender: "Coach B (Team GroupMe)",
          segments: [
            { text: "Hey it's Coach, my phone's broken. Need someone to grab a $50 Google Play card for the team gift — " },
            { text: "can you send me the code off the back", flag: true },
            { text: " once you get it?" },
          ],
          explain:
            "Anyone who wants the gift-card CODE (not the card itself) is running a scam — once they have the code, the money is gone and can't be traced. Always double-check with an adult in person first.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "School District",
          text: "Reminder: Picture Day is Tuesday. No need to bring anything unless you're ordering photos through the official school portal.",
          isScam: false,
          explain:
            "This is what a normal school message looks like: no link demanding personal info, no urgency, no payment request out of nowhere. Not everything is a scam — that's the skill.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Riley (friend's hacked IG)",
          lines: [
            "OMG you need to see this video of you, someone posted it 😳",
            "Here's the link, but you gotta log in with your IG to view it since it's flagged",
          ],
          options: [
            { id: "a", text: "The link is a fake Instagram login page that steals your password", correct: true },
            { id: "b", text: "It opens a normal video with no login needed" },
            { id: "c", text: "Instagram sends you a warning about the video first" },
          ],
          explain:
            "'You have to log in to see this' is the oldest Instagram phishing trick — even from a friend's account, since that account is probably already hacked. Never enter your password on a link from a DM.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l3a", text: "Your Apple ID signed in from a new device. If this wasn't you, verify here: appleid-secure-check.net", isScam: true },
            { id: "l3b", text: "Your Cash App verification code is 482913. Don't share this with anyone, even support.", isScam: false },
            { id: "l3c", text: "Bro I'm stuck at the mall, my Venmo's not working — send $10 to this new account for me?", isScam: true },
            { id: "l3d", text: "Your teacher posted a new assignment on Google Classroom.", isScam: false },
            { id: "l3e", text: "You've been randomly picked to test the new PS5 for free! Just cover a small $6.99 shipping fee.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Marketplace buyer",
          text: "Hey I'll buy your PS5 for $400! I'm sending payment now, just click this link to confirm your shipping info first.",
          options: [
            { id: "a", label: "Marketplace scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Tech support scam" },
            { id: "d", label: "Lottery scam" },
          ],
          explain:
            "Real buyers pay through the marketplace's built-in checkout, not by DMing you a separate 'confirm shipping' link — that link exists to steal your info or card details.",
        },
      },
    ],
  },

  // ═══════════════════════ SET B (rounds 4-6) ══════════════════════════════
  // Loaded via "Play One More Set" after Set A. All-new scenarios — nothing
  // here repeats a message, sender, or scam from Set A.

  // ── Round 4 — New Loot ────────────────────────────────────────────────────
  {
    number: 4,
    title: "New Loot",
    tagline: "Fresh scams, same old tricks.",
    difficulty: 2,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "FreeSkinsDaily",
          segments: [
            { text: "New skin drop! " },
            { text: "Log in with your Epic account here to unlock it early", flag: true },
            { text: " before the servers update." },
          ],
          explain:
            "\"Early access\" skin sites always want your real game login — that's the only way they can hijack your account. No outside site can unlock in-game items.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Roblox Rewards",
          text: "🎁 Claim your free 800 Robux! Just verify your account by entering your password on this page to receive it instantly.",
          isScam: true,
          explain:
            "Roblox never asks for your password on an outside page to 'verify' a reward — that's exactly how accounts get stolen. Free-currency claims like this are always fake.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "SnapPrize",
          lines: [
            "🔥 You unlocked a mystery Snapchat prize!",
            "Just add this account and send a selfie to verify you're a real person and claim it.",
          ],
          options: [
            { id: "a", text: "They use the selfie to impersonate or pressure you later", correct: true },
            { id: "b", text: "They send the prize immediately, no further contact" },
            { id: "c", text: "Snapchat support confirms the prize by DM" },
          ],
          explain:
            "\"Send a selfie to verify\" is a data-harvesting setup — legitimate prizes never require a photo of you first. Never send personal photos to unlock anything online.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l4a", text: "Get a free Fortnite skin code! Just enter your Epic Games login here: epicfree-codes.net", isScam: true },
            { id: "l4b", text: "Xbox: Your Game Pass renewed successfully. Manage it anytime in the app.", isScam: false },
            { id: "l4c", text: "DM me your Discord password so I can gift you Nitro for free!", isScam: true },
            { id: "l4d", text: "Your Steam wishlist item is on sale — 40% off today only, in the official store.", isScam: false },
            { id: "l4e", text: "You've been chosen for a free gaming laptop! Click now, offer ends in 5 minutes.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "You just won a rare skin bundle worth $200! Click the link and log in with your game account to claim it before it expires tonight.",
          options: [
            { id: "a", label: "Fake giveaway scam", correct: true },
            { id: "b", label: "Romance scam" },
            { id: "c", label: "Job scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "A 'prize' that requires your real login to claim is never a real prize — it's a credential-theft trap disguised as a giveaway.",
        },
      },
    ],
  },

  // ── Round 5 — Group Chat ──────────────────────────────────────────────────
  {
    number: 5,
    title: "Group Chat",
    tagline: "Everyone's in your DMs today.",
    difficulty: 3,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Maya (bestie)",
          segments: [
            { text: "Hey, I'm locked out of my bank app rn, " },
            { text: "can you Zelle $40 to my cousin's account for me real quick", flag: true },
            { text: "? I'll pay you back tomorrow, promise!" },
          ],
          explain:
            "Being asked to send money to a THIRD PARTY'S account (not even your friend's own) is a classic sign the account is hacked. Always verify by calling, not replying in the same chat.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "TikTok Team",
          text: "Your account has unusual activity. Confirm your identity now or lose your account in 24 hours: tiktoks-verify-account.com",
          isScam: true,
          explain:
            "TikTok never handles account security through an outside link with a countdown — that's a phishing page built to steal your login the moment you 'confirm.'",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "New DM",
          lines: [
            "Hey, I'm a scout for a modeling brand and your photos are amazing 😍",
            "We'd love to feature you — just send us your address and a $30 'application fee' to get started!",
          ],
          options: [
            { id: "a", text: "They ask for your address and money before anything is real", correct: true },
            { id: "b", text: "They arrange a real photoshoot with a signed contract first" },
            { id: "c", text: "They ask a parent to confirm the offer with them directly" },
          ],
          explain:
            "A real opportunity never charges YOU to apply. Asking for an address plus a fee upfront is the exact shape of a scouting scam that targets teens.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l5a", text: "It's me, lost my phone, texting from a friend's — send $25 to this Cash App tag for me?", isScam: true },
            { id: "l5b", text: "Venmo: You received $10.00 from Alex R. for lunch 🍕", isScam: false },
            { id: "l5c", text: "This is Snapchat Support — read us the code we just texted you to restore your streak.", isScam: true },
            { id: "l5d", text: "Your group chat added a new member: Jordan.", isScam: false },
            { id: "l5e", text: "OMG check who unfollowed you, click here to see the list: whounfollowedme-check.net", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Unknown number",
          text: "Hi! You've been selected for a $1,500 scholarship based on your GPA. Just send a $20 verification fee to reserve your award today!",
          options: [
            { id: "a", label: "Fake scholarship scam", correct: true },
            { id: "b", label: "Marketplace scam" },
            { id: "c", label: "Investment scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "Scholarships never charge a 'verification fee' — any award that asks you to pay to receive money is fake, full stop.",
        },
      },
    ],
  },

  // ── Round 6 — Boss Round ──────────────────────────────────────────────────
  // Subtler tells + more safe decoys, same as Set A's Round 3.
  {
    number: 6,
    title: "Boss Round",
    tagline: "The subtle ones. Stay sharp.",
    difficulty: 4,
    steps: [
      {
        kind: "tap-flag",
        content: {
          sender: "Coach Diaz (Team Chat)",
          segments: [
            { text: "Hey, phone's dead, borrowing a friend's. Need someone to grab a $100 Amazon card for the banquet — " },
            { text: "just send me a photo of the code on the back", flag: true },
            { text: " once you've got it." },
          ],
          explain:
            "Wanting a PHOTO of the gift-card code (not the card) is the tell — once they have that code, the balance is instantly and untraceably gone. Always confirm with an adult in person.",
        },
      },
      {
        kind: "safe-scam",
        content: {
          sender: "Your School",
          text: "Reminder: Report cards go live in the parent portal Friday. No action needed — log in through the official school website as usual.",
          isScam: false,
          explain:
            "A normal school update: no link demanding info, no urgency, no payment. This is exactly what a real school message looks like — not everything is a scam.",
        },
      },
      {
        kind: "what-next",
        content: {
          sender: "Jordan (friend's hacked account)",
          lines: [
            "Bro is this you in this video?? 💀",
            "Link's kinda broken, you gotta log into IG again real quick to see it",
          ],
          options: [
            { id: "a", text: "The 'login again' page is fake and steals your password", correct: true },
            { id: "b", text: "The video plays instantly without any login" },
            { id: "c", text: "Instagram flags the video as fake automatically" },
          ],
          explain:
            "'Log in again to view this' is the same old Instagram phishing trick, even coming from a friend's account — because that account is almost certainly hacked already.",
        },
      },
      {
        kind: "lightning",
        content: {
          scenarios: [
            { id: "l6a", text: "Your Google account was signed in from a new device. If this wasn't you, secure it here: google-account-check.net", isScam: true },
            { id: "l6b", text: "Your Venmo verification code is 719204. Never share this code with anyone.", isScam: false },
            { id: "l6c", text: "Hey it's your ride, running late — can you send $15 to this new Cash App so I can get gas?", isScam: true },
            { id: "l6d", text: "New grade posted in your Canvas dashboard.", isScam: false },
            { id: "l6e", text: "You're our 500th visitor today! Claim your free AirPods before the timer runs out.", isScam: true },
          ],
        },
      },
      {
        kind: "name-scam",
        content: {
          sender: "Buyer (Marketplace app)",
          text: "I'll take your PS5 for $380! I already sent the payment — just tap this link to confirm your address so it goes through.",
          options: [
            { id: "a", label: "Marketplace scam", correct: true },
            { id: "b", label: "Job scam" },
            { id: "c", label: "Romance scam" },
            { id: "d", label: "Tech support scam" },
          ],
          explain:
            "Real marketplace payments never need a separate 'confirm your address' link — that link exists only to steal your information or card details.",
        },
      },
    ],
  },
];
