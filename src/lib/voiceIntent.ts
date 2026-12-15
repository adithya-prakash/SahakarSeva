import { getFloor } from "@/lib/fairWageFloors";

export type ExtractedBookingIntent = {
  skill: string;
  locality: string;
  budget: number | null;
  notes: string;
};

const SKILL_KEYWORDS: Array<{ skill: string; patterns: string[] }> = [
  {
    skill: "Electrician",
    patterns: [
      "electric", "wiring", "switch", "socket", "fan", "light", "bulb", "mcb",
      "fuse", "short circuit", "power", "inverter", "voltage", "ac ", "fridge",
      "tv", "television", "appliance", "plug",
      // Kannada
      "ಕರೆಂಟ್", "ವಿದ್ಯುತ್", "ಸ್ವಿಚ್", "ಫ್ಯಾನ್", "ಲೈಟ್", "ವೈರ್", "ಟಿವಿ", "ಮೋಟಾರ್",
      // Hindi
      "बिजली", "पंखा", "स्विच", "लाइट", "वायर", "करंट", "टीवी", "इन्वर्टर"
    ]
  },
  {
    skill: "Plumber",
    patterns: [
      "plumb", "pipe", "tap", "faucet", "leak", "water", "sink", "drain",
      "toilet", "bathroom", "shower", "flush", "tank", "geyser", "clog",
      // Kannada
      "ಪೈಪ್", "ನಲ್ಲಿ", "ನೀರು", "ಸೋರಿಕೆ", "ಬಾತ್ರೂಮ್", "ಸಿಂಕ್", "ಟ್ಯಾಂಕ್",
      // Hindi
      "नल", "पाइप", "पानी", "लीक", "बाथरूम", "टंकी", "सिंक"
    ]
  },
  {
    skill: "Carpenter",
    patterns: [
      "carpent", "wood", "door", "hinge", "lock", "window", "cupboard",
      "wardrobe", "table", "chair", "bed", "shelf", "cabinet", "furniture",
      // Kannada
      "ಮರ", "ಬಾಗಿಲು", "ಕಿಟಕಿ", "ಬೀಗ", "ಟೇಬಲ್", "ಕುರ್ಚಿ", "ಕಬೋರ್ಡ್",
      // Hindi
      "लकड़ी", "दरवाजा", "खिड़की", "ताला", "मेज", "कुर्सी", "अलमारी", "फर्नीचर"
    ]
  },
  {
    skill: "Painter",
    patterns: [
      "paint", "wall", "ceiling", "primer", "colour", "color", "whitewash", "putty",
      // Kannada
      "ಬಣ್ಣ", "ಪೇಂಟ್", "ಗೋಡೆ",
      // Hindi
      "पेंट", "रंग", "दीवार", "पुट्टी"
    ]
  },
  {
    skill: "Domestic Help",
    patterns: [
      "domestic", "maid", "cook", "cooking", "dishes", "utensil", "laundry",
      "ironing", "househelp", "helper", "chores", "sweeping", "mopping",
      // Kannada
      "ಅಡುಗೆ", "ಮನೆ ಕೆಲಸ", "ಪಾತ್ರೆ", "ಬಟ್ಟೆ",
      // Hindi
      "खाना", "रसोई", "बर्तन", "कपड़े", "झाड़ू", "पोछा", "कामवाली"
    ]
  },
  {
    skill: "Driver",
    patterns: [
      "driver", "drive", "car", "cab", "pickup", "drop", "airport", "trip",
      // Kannada
      "ಡ್ರೈವರ್", "ಕಾರು", "ವಾಹನ",
      // Hindi
      "ड्राइवर", "गाड़ी", "कार"
    ]
  },
  {
    skill: "Gardener",
    patterns: [
      "garden", "plant", "lawn", "grass", "tree", "prune", "trim", "soil", "pot",
      // Kannada
      "ತೋಟ", "ಗಿಡ", "ಮರ", "ಹೂವು",
      // Hindi
      "बगीचा", "पौधे", "पेड़", "घास", "माली"
    ]
  },
  {
    skill: "Cleaner",
    patterns: [
      "clean", "deep clean", "sofa", "carpet", "sanitize", "dust", "wash", "kitchen clean",
      // Kannada
      "ಸ್ವಚ್ಛ", "ಶುಚಿ", "ಸೋಫಾ",
      // Hindi
      "सफाई", "क्लीनिंग", "सोफा"
    ]
  }
];

const LOCALITY_MATCHES: Array<{ locality: string; patterns: string[] }> = [
  { locality: "Indiranagar", patterns: ["indiranagar", "indira nagar", "ಇಂದಿರಾನಗರ", "इंदिरानगर"] },
  { locality: "Koramangala", patterns: ["koramangala", "ಕೋರಮಂಗಲ", "कोरमंगला"] },
  { locality: "HSR Layout", patterns: ["hsr", "hsr layout", "ಎಚ್ಎಸ್ಆರ್", "एचएसआर"] },
  { locality: "Jayanagar", patterns: ["jayanagar", "ಜಯನಗರ", "जयनगर"] },
  { locality: "Whitefield", patterns: ["whitefield", "ವೈಟ್‌ಫೀಲ್ಡ್", "ವೈಟ್ ಫೀಲ್ಡ್", "व्हाइटफील्ड"] },
  { locality: "Malleswaram", patterns: ["malleswaram", "malleshwaram", "ಮಲ್ಲೇಶ್ವರಂ", "मल्लेश्वरम"] }
];

export function extractBookingIntent(transcript: string): ExtractedBookingIntent {
  const lower = transcript.toLowerCase();

  let matchedSkill = "Electrician";
  let bestScore = 0;

  for (const entry of SKILL_KEYWORDS) {
    let score = 0;
    for (const pattern of entry.patterns) {
      if (lower.includes(pattern)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      matchedSkill = entry.skill;
    }
  }

  let matchedLocality = "Indiranagar";
  for (const loc of LOCALITY_MATCHES) {
    if (loc.patterns.some((p) => lower.includes(p))) {
      matchedLocality = loc.locality;
      break;
    }
  }

  // Extract an explicit INR budget if mentioned (e.g. "500 rupees", "₹450")
  const numberMatch = transcript.match(/(?:₹|rs\.?|inr)?\s*(\d{3,4})\b/i);
  const parsedBudget = numberMatch ? Number(numberMatch[1]) : null;
  const floor = getFloor(matchedSkill);
  const budget = parsedBudget && parsedBudget >= 100 ? Math.max(parsedBudget, floor) : null;

  return {
    skill: matchedSkill,
    locality: matchedLocality,
    budget,
    notes: transcript.trim()
  };
}
