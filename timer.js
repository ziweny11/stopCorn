// Timer utility for stopCorn extension

// Timer state
let timerState = {
  startTime: null,
  isActive: false,
  lastResetTime: null,
  gracePeriodStart: null,
  gracePeriodActive: false
};

// Initialize timer
async function initializeTimer() {
  try {
    const result = await chrome.storage.local.get(['stopCornTimer']);
    if (result.stopCornTimer) {
      timerState = result.stopCornTimer;
      
      // Check if grace period has expired
      if (timerState.gracePeriodActive && timerState.gracePeriodStart) {
        const now = Date.now();
        
        if (now - timerState.gracePeriodStart > window.stopCornConfig.gracePeriodDuration) {
          // Grace period expired, reactivate blocking and reset timer
          timerState.gracePeriodActive = false;
          timerState.gracePeriodStart = null;
          timerState.startTime = Date.now(); // Reset timer to 0
          timerState.lastResetTime = Date.now();
          await saveTimerState();
        }
      }
    } else {
      // First time setup
      timerState = {
        startTime: Date.now(),
        isActive: true,
        lastResetTime: null,
        gracePeriodStart: null,
        gracePeriodActive: false
      };
      await saveTimerState();
    }
  } catch (e) {
    console.log('stopCorn: Error initializing timer:', e);
    // Fallback to current time
    timerState = {
      startTime: Date.now(),
      isActive: true,
      lastResetTime: null,
      gracePeriodStart: null,
      gracePeriodActive: false
    };
  }
}

// Save timer state to storage
async function saveTimerState() {
  try {
    await chrome.storage.local.set({ stopCornTimer: timerState });
  } catch (e) {
    console.log('stopCorn: Error saving timer state:', e);
  }
}

// Reset timer (when user continues to porn site)
async function resetTimer() {
  timerState = {
    startTime: Date.now(),
    isActive: true,
    lastResetTime: Date.now(),
    gracePeriodStart: null,
    gracePeriodActive: false
  };
  await saveTimerState();
}

// Start grace period (configurable duration of unrestricted access)
async function startGracePeriod() {
  const durationSeconds = window.stopCornConfig.gracePeriodDuration / 1000;
  console.log(`stopCorn: Starting ${durationSeconds}-second grace period...`);
  timerState.gracePeriodActive = true;
  timerState.gracePeriodStart = Date.now();
  await saveTimerState();
  console.log('stopCorn: Grace period started at:', new Date(timerState.gracePeriodStart));
}

// Get current streak duration
function getCurrentStreak() {
  if (!timerState.isActive || !timerState.startTime) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  
  const now = Date.now();
  const duration = now - timerState.startTime;
  
  const days = Math.floor(duration / (1000 * 60 * 60 * 24));
  const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((duration % (1000 * 60)) / 1000);
  
  return { days, hours, minutes, seconds };
}

// Get grace period start time
function getGracePeriodStart() {
  return timerState.gracePeriodStart;
}

// Check if currently in grace period
function isInGracePeriod() {
  return timerState.gracePeriodActive && timerState.gracePeriodStart;
}

// Format streak for display
function formatStreak(streak) {
  return `${streak.days} Days ${streak.hours} Hours ${streak.minutes} Minutes ${streak.seconds} Seconds`;
}

// Continue to original site
async function continueToSite() {
  // Start grace period instead of resetting timer
  await startGracePeriod();
  
  // Redirect to the original blocked site
  window.location.href = window.location.href;
}

// Check if blocking should be active
function shouldBlock() {
  // If grace period is active, check if it has expired
  if (timerState.gracePeriodActive && timerState.gracePeriodStart) {
    const now = Date.now();
    
    // If grace period has expired, reactivate blocking and reset timer
    if (now - timerState.gracePeriodStart > window.stopCornConfig.gracePeriodDuration) {
      timerState.gracePeriodActive = false;
      timerState.gracePeriodStart = null;
      timerState.startTime = Date.now(); // Reset timer to 0
      timerState.lastResetTime = Date.now();
      saveTimerState(); // Async but we don't need to wait
      return true;
    }
    
    return false; // Still in grace period
  }
  
  return true; // No grace period, block normally
}

// Periodic check for grace period expiration
function startGracePeriodMonitor() {
  // Check every second if grace period has expired
  setInterval(() => {
    if (timerState.gracePeriodActive && timerState.gracePeriodStart) {
      const now = Date.now();
      if (now - timerState.gracePeriodStart > window.stopCornConfig.gracePeriodDuration) {
        console.log('stopCorn: Grace period expired, reactivating blocking...');
        // Grace period expired, reactivate blocking and reset timer
        timerState.gracePeriodActive = false;
        timerState.gracePeriodStart = null;
        timerState.startTime = Date.now(); // Reset timer to 0
        timerState.lastResetTime = Date.now();
        saveTimerState();
        
        // Force page reload to apply blocking immediately
        if (window.location.href) {
          console.log('stopCorn: Reloading page to apply blocking...');
          window.location.reload();
        }
      }
    }
  }, 1000); // Check every second
}

// Make functions globally available
window.stopCornTimer = {
  initializeTimer,
  resetTimer,
  startGracePeriod,
  getCurrentStreak,
  getGracePeriodStart,
  isInGracePeriod,
  formatStreak,
  continueToSite,
  shouldBlock,
  startGracePeriodMonitor
}; 