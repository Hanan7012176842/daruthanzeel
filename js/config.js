/**
 * Daruthanzeel Academy — Institution Configuration
 * Kulangarapeedika, Kozhikode South, Kerala — 673002
 */

const INSTITUTION_CONFIG = {
  // General Info
  name: "Daruthanzeel Academy",
  shortName: "Daruthanzeel",
  tagline: "Wisdom Education Board Affiliated Academy • Kulangarapeedika, Kozhikode South",
  logoEmblem: "assets/images/logo-emblem.png",
  logoWordmark: "assets/images/logo-wordmark.png",
  logoWordmarkLight: "assets/images/logo-wordmark-light.png",
  favicon: "assets/images/favicon.png",
  establishedYear: "2015",
  affiliation: "Wisdom Education Board (Wisdom Islamic Organization)",

  // Contact Information
  phone: "+91 96337 12338",
  phoneRaw: "+919633712338",
  phoneSecondary: "+91 85473 23257 (Call Only)",
  phoneSecondaryRaw: "+918547323257",
  whatsapp: "+91 96337 12338",
  whatsappRaw: "919633712338",
  email: "office@daruthanzeel.in",
  admissionEmail: "admissions@daruthanzeel.in",
  address: "Kulangarapeedika, Kozhikode South, Kerala — 673002",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Daruthanzeel+Academy+Kulangarapeedika+Kozhikode+South+Kerala+673002",
  officeHours: "Daily Madrasa (Mon–Fri): Morning 6:30–8:00 AM | Evening 4:30–6:00 PM | Sunday: 6:30 AM – 11:30 AM",

  // Core Philosophy
  vision: "Transforming student perspectives and character in harmony with Islamic values, nurturing intellectual growth and directing creative talents toward goodness.",
  mission: "Imparting authentic religious and moral education simply and effectively to the new generation using contemporary, systematic methodologies.",

  // Leadership
  principalName: "Academic & Madrasa Administration",
  principalTitle: "Daruthanzeel Academy, Kulangarapeedika",
  principalMessage: "At Daruthanzeel Academy, we walk hand-in-hand with parents to raise confident, morally grounded, and intellectually curious young learners.",

  // Social Media Handles
  socials: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com"
  }
};

// Export to window scope for easy global access
if (typeof window !== 'undefined') {
  window.INSTITUTION_CONFIG = INSTITUTION_CONFIG;
}
