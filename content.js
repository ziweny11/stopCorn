// Main content script for stopCorn extension
// Simple workflow: detect porn site → cover with blue background → show message → keep covered until tab closed

// Initialize timer when extension loads
async function initializeExtension() {
  await window.stopCornTimer.initializeTimer();
  // Start monitoring grace period expiration
  window.stopCornTimer.startGracePeriodMonitor();
}

// Main function: check and block if needed
async function checkAndBlock() {
  if (window.stopCornUtils.isBlocked()) {
    console.log('stopCorn: Blocking porn site detected');
    await window.stopCornUI.createOverlay();
  }
}

// Initialize extension
initializeExtension();

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAndBlock);
} else {
  checkAndBlock();
}

// Also run on page load
window.addEventListener('load', checkAndBlock); 