// Configuration file for stopCorn extension

// List of blocked porn sites
const blockedSites = [
  'pornhub.com',
  'xvideos.com',
  'xnxx.com',
  'redtube.com',
  'youporn.com',
  'tube8.com',
  'spankbang.com',
  'xhamster.com',
  'beeg.com',
  'nudevista.com',
  'pornhd.com',
  'brazzers.com',
  'bangbros.com',
  'realitykings.com',
  'naughtyamerica.com',
  'digitalplayground.com',
  'wicked.com',
  'vivid.com',
  'playboy.com',
  'penthouse.com'
];

// Wisdom quotes (randomly selected)
const wisdomQuotes = [
  "The greatest victory is victory over yourself.",
  "Your future self is watching you right now through memories.",
  "Discipline is choosing between what you want now and what you want most.",
  "Every moment is a fresh beginning.",
  "You are stronger than you think.",
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The mind is everything. What you think you become."
];

// Grace period configuration (in milliseconds)
const gracePeriodDuration = 60 * 60 * 1000; // 10 seconds - change this value as needed

// UI Configuration
const uiConfig = {
  overlayId: 'stopcorn-overlay',
  imageWidth: 450,
  imageHeight: 300
};

// Make variables globally available
window.stopCornConfig = {
  blockedSites,
  wisdomQuotes,
  uiConfig,
  gracePeriodDuration
}; 