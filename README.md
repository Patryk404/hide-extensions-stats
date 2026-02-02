# Hide Assignment Extensions

A Chrome browser extension that hides the "Assignment extensions used" statistic from the Minerva course dashboard.

## Overview

Minerva University removed the extension policy, but the old extension layout is still on the website, and it is a trouble for me, so I decided to create a Chrome extension that removes it.
This extension automatically removes the "Assignment extensions used" stat from the course home page (`/app`), providing a cleaner dashboard view by hiding this metric and its associated data.

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the `hide-extensions-stats` folder
6. The extension is now installed and active

## How It Works

The extension uses a content script that:

- Runs on pages matching `https://forum.minerva.edu/*`
- Detects the presence of the "Assignment extensions used" text on the page
- Hides the parent container that holds both the stat label and its value
- Continuously monitors the page for dynamic updates using a `MutationObserver`

## Files

- **manifest.json** - Extension configuration and metadata
- **content.js** - Main script that hides the assignment extensions stat

## Technical Details

The content script works by:

1. Checking if the current page is the home page (`/app` or `/app/`)
2. Querying all DOM elements for text containing "Assignment extensions used"
3. Hiding the parent element of the matching text node
4. Setting up a mutation observer to re-run the hiding logic when the DOM changes (for dynamic page updates)

## Compatibility

- Chrome/Chromium-based browsers
- Minerva (forum.minerva.edu)

## License

MIT
