// UI functions for stopCorn extension

// Flag to prevent multiple overlays
let overlayCreated = false;

// Create the blocking overlay
async function createOverlay() {
  // Prevent multiple overlays
  if (overlayCreated) return;
  
  // Remove any existing overlay
  const existing = document.getElementById(window.stopCornConfig.uiConfig.overlayId);
  if (existing) existing.remove();

  // Create overlay container
  const overlay = document.createElement('div');
  overlay.id = window.stopCornConfig.uiConfig.overlayId;
  
  // First layer: Blue background
  overlay.style.cssText = `
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    z-index: 2147483647 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif !important;
    overflow-y: auto !important;
    padding: 20px !important;
    box-sizing: border-box !important;
  `;

  // Second layer: Side-by-side layout
  overlay.innerHTML = `
    <div style="
      background: rgba(255, 255, 255, 0.95);
      border-radius: 25px;
      padding: 40px;
      max-width: 1200px;
      width: 90%;
      display: flex;
      gap: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
    ">
      
      <!-- Left Side: Image and Quote -->
      <div style="
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      ">
        
        <!-- Random Image -->
        <div style="margin-bottom: 20px;">
          <img src="${await window.stopCornUtils.getRandomImage()}" style="
            width: ${window.stopCornConfig.uiConfig.imageWidth}px;
            height: ${window.stopCornConfig.uiConfig.imageHeight}px;
            object-fit: cover;
            border-radius: 15px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          " alt="Motivational image">
        </div>

        <!-- Wisdom Quote -->
        <div style="
          background: #f8f9fa;
          padding: 20px;
          border-radius: 15px;
          border-left: 4px solid #667eea;
          text-align: center;
        ">
          <div style="
            font-size: 1.1rem;
            color: #333;
            font-style: italic;
            line-height: 1.5;
          ">"${window.stopCornUtils.getRandomQuote()}"</div>
        </div>
      </div>

      <!-- Right Side: Counter, Motivation, and Actions -->
      <div style="
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        text-align: center;
        height: 100%;
      ">
        
        <!-- TOP: Time Counter -->
        <div style="
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
        ">
          <div style="font-size: 1.2rem; margin-bottom: 5px; opacity: 0.9;">Your Clean Streak</div>
          <div id="streak-days" style="font-size: 3rem; font-weight: bold;">0 Days</div>
          <div id="streak-time" style="font-size: 1.5rem; font-weight: 500;">0 Hours 0 Minutes 0 Seconds</div>
          <div id="grace-period-info" style="font-size: 1rem; margin-top: 10px; opacity: 0.8; display: none;">
            ⏰ Grace Period Active - <span id="grace-countdown">10</span> seconds left
          </div>
        </div>

        <!-- MIDDLE: Stop Symbol and Motivation -->
        <div style="
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
        ">
          <!-- Stop Symbol and Message on one line -->
          <div style="
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
          ">
            <span style="font-size: 4rem;">🚫</span>
            <h1 style="
              font-size: 3.5rem;
              color: #333;
              font-weight: 700;
              margin: 0;
            ">STOP!</h1>
          </div>
          
          <h2 style="
            font-size: 2rem;
            margin-bottom: 25px;
            color: #555;
            font-weight: 500;
          ">You're better than this</h2>

          <!-- Motivational Message -->
          <div style="
            background: #e8f5e8;
            padding: 25px;
            border-radius: 15px;
            border-left: 4px solid #2ed573;
            max-width: 400px;
          ">
            <p style="
              font-size: 1.1rem;
              line-height: 1.6;
              color: #2d5a2d;
            ">This content is not good for your mental health and productivity. 
            Take a deep breath and redirect your energy to something positive.</p>
          </div>
        </div>

        <!-- BOTTOM: Action Buttons -->
        <div style="
          display: flex;
          gap: 20px;
          justify-content: center;
        ">
          <button id="reddit-btn" style="
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            border: none;
            padding: 18px 35px;
            font-size: 1.1rem;
            border-radius: 12px;
            cursor: pointer;
            font-weight: 600;
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
            transition: all 0.3s ease;
          ">Go to Reddit</button>
          
          <button id="continue-btn" style="
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
            border: none;
            padding: 18px 35px;
            font-size: 1.1rem;
            border-radius: 12px;
            cursor: pointer;
            font-weight: 600;
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
            transition: all 0.3s ease;
          ">Continue to Site</button>
        </div>
      </div>

    </div>
  `;

  // Add overlay to page
  document.documentElement.appendChild(overlay);
  
  // Prevent page interaction but allow overlay clicks
  document.documentElement.style.pointerEvents = 'none';
  document.body.style.pointerEvents = 'none';
  
  // Make overlay clickable
  overlay.style.pointerEvents = 'auto';
  
  // Add button functionality
  document.getElementById('reddit-btn').addEventListener('click', () => {
    window.location.href = 'https://www.reddit.com';
  });
  
  document.getElementById('continue-btn').addEventListener('click', async () => {
    await window.stopCornTimer.continueToSite();
  });
  
  // Start real-time timer updates
  startTimerUpdates();
  
  // Mark overlay as created
  overlayCreated = true;
}

// Update timer display in real-time
function updateTimerDisplay() {
  const streak = window.stopCornTimer.getCurrentStreak();
  const daysElement = document.getElementById('streak-days');
  const timeElement = document.getElementById('streak-time');
  const gracePeriodElement = document.getElementById('grace-period-info');
  const graceCountdownElement = document.getElementById('grace-countdown');
  
  if (daysElement && timeElement) {
    daysElement.textContent = `${streak.days} Days`;
    timeElement.textContent = `${streak.hours} Hours ${streak.minutes} Minutes ${streak.seconds} Seconds`;
    
    // Show grace period info if active
    if (gracePeriodElement) {
      if (window.stopCornTimer.isInGracePeriod()) {
        gracePeriodElement.style.display = 'block';
        
        // Update grace period countdown
        if (graceCountdownElement) {
          const now = Date.now();
          const gracePeriodStart = window.stopCornTimer.getGracePeriodStart();
          if (gracePeriodStart) {
            const timeLeft = Math.max(0, Math.ceil((gracePeriodStart + window.stopCornConfig.gracePeriodDuration - now) / 1000));
            graceCountdownElement.textContent = timeLeft;
          }
        }
      } else {
        gracePeriodElement.style.display = 'none';
      }
    }
  }
}

// Start timer updates
function startTimerUpdates() {
  // Update immediately
  updateTimerDisplay();
  
  // Update every second
  setInterval(updateTimerDisplay, 1000);
}

// Make function globally available
window.stopCornUI = {
  createOverlay
}; 