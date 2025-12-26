# Quick Setup Guide

## Step 1: Generate Icons (Optional but Recommended)

1. Open `generate-icons.html` in Chrome
2. Click "Download All Icons" button
3. Move the downloaded PNG files to the `icons/` folder:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

**Note:** If you skip this step, the extension will still work but may show a default icon.

## Step 2: Load Extension in Chrome

1. Open Google Chrome
2. Navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **"Load unpacked"** button
5. Select the `Project` folder (the folder containing `manifest.json`)
6. The extension should now appear in your extensions list

## Step 3: Test the Extension

### Option A: Test with Included Test Form
1. Open `test-form.html` in Chrome (drag and drop the file into Chrome, or use `file://` path)
2. Click the extension icon in Chrome's toolbar
3. Click **"Autofill Form"** button
4. Verify all fields are filled automatically

### Option B: Test on Real Job Site
1. Navigate to any job application website (e.g., LinkedIn, Indeed, company career pages)
2. Open a job application form
3. Click the extension icon
4. Click **"Autofill Form"** button
5. Review the filled fields

## Troubleshooting

- **Extension not appearing?** Make sure Developer mode is enabled
- **Button not working?** Reload the extension after making changes
- **Fields not filling?** Check browser console (F12) for errors
- **Icons missing?** Generate icons using `generate-icons.html` or use placeholder icons

## Next Steps

- Customize your information in `scripts/popup.js` (DEFAULT_PROFILE)
- Test on various job application websites
- Submit your assignment!

