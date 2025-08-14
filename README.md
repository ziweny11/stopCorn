# stopCorn

> **Stay Focused. Stay Free.** A Chrome extension to help quit porn addiction with a clean, calm interface and positive motivation.

> **戒之在色，慎之于微** - *Guard against lust, be careful about the small things*

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-blue?logo=google-chrome)](https://chromewebstore.google.com/detail/stopcorn/odjkdmabfbipeoibeafgkpicpepnkcpg)
[![Version](https://img.shields.io/badge/version-1.0-brightgreen)](https://chromewebstore.google.com/detail/stopcorn/odjkdmabfbipeoibeafgkpicpepnkcpg)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Features

- **Automatic Blocking**: Blocks access to major pornographic websites instantly
- **Full-Screen Overlay**: Covers the entire screen with motivational messages
- **Audio Support**: Plays motivational audio when blocking occurs
- **Redirect Options**: Provides buttons to close tab or redirect to positive content
- **Comprehensive Domain List**: Blocks 20+ major pornographic websites
- **Non-Intrusive**: Works silently in the background until triggered
- **Beautiful UI**: Clean, calming interface with positive reinforcement
- **Privacy First**: Zero data tracking, completely local processing

## Quick Start

### Install from Chrome Web Store (Recommended)
**[Get stopCorn on Chrome Web Store](https://chromewebstore.google.com/detail/stopcorn/odjkdmabfbipeoibeafgkpicpepnkcpg)**

### Manual Installation (Developer Mode)
1. **Enable Developer Mode**
   - Open Chrome and go to `chrome://extensions/`
   - Toggle on "Developer mode" (top right corner)

2. **Load the Extension**
   - Click "Load unpacked" button
   - Select the folder containing this extension
   - Extension will appear in your extensions list

3. **Test the Extension**
   - Try navigating to any blocked website
   - You'll see a full-screen motivational overlay
   - Audio plays automatically (if provided)


## Project Structure

```
stopCorn/
├── manifest.json          # Extension configuration
├── background.js          # Background service worker
├── content.js            # Main blocking logic and overlay
├── timer.js              # Timer functionality
├── ui.js                 # User interface components
├── utils.js              # Utility functions
├── config.js             # Configuration settings
├── imgs/                 # Motivational images
└── README.md            # This file
```

## Customization

### Adding More Blocked Sites
Edit the `blockedDomains` array in `content.js` and `background.js`

### Changing the Overlay Design
Modify CSS styles in the `createBlockingOverlay()` function in `content.js`

### Custom Audio/Image
Replace placeholder files with your own motivational content

### Background Configuration
Choose between image or gradient background:
- **Gradient**: `BACKGROUND_TYPE = 'gradient';` (default)
- **Image**: `BACKGROUND_TYPE = 'image';` (uses motivational images)

## Privacy & Security

- **No Data Collection**: Extension doesn't collect or store personal data
- **Local Processing**: All blocking logic runs locally in your browser
- **No Tracking**: No analytics or tracking of browsing habits
- **Open Source**: All code is visible and can be audited


## Future Enhancements

- [ ] Time tracking and statistics
- [ ] Customizable blocked site lists
- [ ] Integration with productivity apps
- [ ] Progress tracking and milestones
- [ ] Community support features
- [ ] Mobile app companion


## Support

This extension is designed to help those working to overcome porn addiction. The blocking is immediate and comprehensive, providing a strong barrier against relapse while offering positive alternatives.

**Need help?** Open an issue on GitHub or contact the developer.

---

**If this extension helps you, please consider giving it a rating on the [Chrome Web Store](https://chromewebstore.google.com/detail/stopcorn/odjkdmabfbipeoibeafgkpicpepnkcpg)!**

**Made with love to help people build better habits and reclaim their time and focus.** 