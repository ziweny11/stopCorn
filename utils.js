// Utility functions for stopCorn extension

// Check if current site is blocked
function isBlocked() {
  const currentSite = window.location.hostname.toLowerCase();
  const isPornSite = window.stopCornConfig.blockedSites.some(site => currentSite.includes(site));
  
  // Only block if it's a porn site AND blocking should be active
  return isPornSite && window.stopCornTimer.shouldBlock();
}

// Get random quote
function getRandomQuote() {
  return window.stopCornConfig.wisdomQuotes[Math.floor(Math.random() * window.stopCornConfig.wisdomQuotes.length)];
}

// Get random image from imgs folder (blackbox approach)
async function getRandomImage() {
  try {
    // Ask background script for a random image
    const response = await chrome.runtime.sendMessage({ action: 'getRandomImage' });
    if (response && response.image) {
      return chrome.runtime.getURL(`imgs/${response.image}`);
    }
  } catch (e) {
    console.log('stopCorn: Error getting random image:', e);
  }
  
  // Fallback to a default image if background script fails
  return chrome.runtime.getURL('imgs/vidar-nordli-mathisen-9HGqJq3vglc-unsplash.jpg');
}

// Format time counter
function formatTimeCounter(days, hours, minutes, seconds) {
  return `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

// Make functions globally available
window.stopCornUtils = {
  isBlocked,
  getRandomQuote,
  getRandomImage,
  formatTimeCounter
}; 