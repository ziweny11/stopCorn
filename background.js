// Background script for stopCorn extension

// Function to discover images in the imgs folder
async function discoverImages() {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  const discoveredImages = [];
  
  // Try to discover images by attempting common patterns
  const patterns = [
    // Common naming patterns
    'image', 'photo', 'pic', 'img',
    // Numbered patterns
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    // Known files from your folder
    'vidar-nordli-mathisen-9HGqJq3vglc-unsplash',
    'kenneth-yang-lJWJLkwIsng-unsplash',
    'aleksandr-ledogorov-G-JJy-Yv_dA-unsplash',
    'sean-musil-Ikyeu274Zxc-unsplash',
    'denys-nevozhai-7nrsVjvALnA-unsplash',
    'drew-beamer-Vc1pJfvoQvY-unsplash',
    'shubham-dhage-t0Bv0OBQuTg-unsplash',
    'austin-chan-ukzHlkoz1IE-unsplash',
    'tengyart-DoqtEEn8SOo-unsplash',
    'mariko-margetson-UbQW2oFUYdE-unsplash',
    'fr0ggy5-DTAXsnD0WVg-unsplash',
    'beat-schuler-9D2WUVsT9_I-unsplash',
    'neom-anozjF6uqI0-unsplash',
    'johannes-plenio-qkfxBc2NQ18-unsplash',
    'dimitry-b-lZU6mTj1WxMdU-unsplash',
    'manja-vitolic-vPkq2qy-ZTA-unsplash',
    'humphrey-m-LOA2mTj1vhc-unsplash',
    'victor-freitas-Yuv-iwByVRQ-unsplash',
    'samuel-girven-VJ2s0c20qCo-unsplash'
  ];
  
  // Test each pattern with each extension
  for (const pattern of patterns) {
    for (const ext of imageExtensions) {
      const filename = `${pattern}${ext}`;
      try {
        const url = chrome.runtime.getURL(`imgs/${filename}`);
        // Test if the image exists by trying to fetch it
        const response = await fetch(url);
        if (response.ok) {
          discoveredImages.push(filename);
        }
      } catch (e) {
        // Image doesn't exist, continue to next
      }
    }
  }
  
  return discoveredImages;
}

// Store discovered images
let availableImages = [];

// Initialize image discovery
chrome.runtime.onInstalled.addListener(async () => {
  console.log('stopCorn: Discovering images...');
  availableImages = await discoverImages();
  console.log('stopCorn: Found images:', availableImages);
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getRandomImage') {
    if (availableImages.length > 0) {
      const randomImage = availableImages[Math.floor(Math.random() * availableImages.length)];
      sendResponse({ image: randomImage });
    } else {
      // Fallback to a default image
      sendResponse({ image: 'vidar-nordli-mathisen-9HGqJq3vglc-unsplash.jpg' });
    }
  }
}); 