# Job Application Autofill Chrome Extension

A simple Chrome extension that fills out job application forms automatically. Just click a button and it fills in your name, email, phone, and skills fields.

## What It Does

When you're applying for jobs and filling out the same information over and over, this extension saves you time. It finds common form fields on any job application page and fills them in with one click.

## How to Install

1. **Download or clone this repo** to your computer

2. **Open Chrome** and go to `chrome://extensions/`

3. **Turn on Developer mode** - there's a toggle in the top right corner

4. **Click "Load unpacked"** and select the folder where you saved this project

5. **That's it!** You should see the extension appear in your list

## How to Use

1. Go to any job application page (LinkedIn, Indeed, company websites, etc.)

2. Click the extension icon in Chrome's toolbar (looks like a puzzle piece)

3. Click the **"Autofill Form"** button

4. Watch the magic happen - all matching fields get filled automatically!

## Setting Your Information

Before using it, you'll want to change the default info to yours. Open `scripts/popup.js` and edit this part:

```javascript
const DEFAULT_PROFILE = {
  fullName: "Your Name Here",
  email: "your.email@example.com",
  phone: "+1 555 123 4567",
  skills: "Your skills and experience here"
};
```

Save the file, then reload the extension in `chrome://extensions/` (click the reload icon).

## Testing

I included a test form (`test-form.html`) so you can try it out. Just open that file in Chrome and use the extension on it.

## How It Works

The extension looks for form fields by checking:
- Field names (like `name="email"`)
- Field IDs (like `id="phone"`)
- Placeholders (like `placeholder="Enter your name"`)
- Labels (like `aria-label="Full Name"`)

It matches common patterns like:
- Name fields: "full name", "your name", "name"
- Email fields: `type="email"` or fields with "email" in the name
- Phone fields: `type="tel"` or fields with "phone", "mobile" in the name
- Skills fields: "skills", "experience", "summary", "about you"

## Project Structure

```
Project/
├── manifest.json          # Extension config file
├── popup.html             # The popup window UI
├── scripts/
│   ├── popup.js          # Handles button clicks and messaging
│   └── content.js        # Does the actual form filling
├── icons/                # Extension icons (you can add your own)
└── test-form.html        # Test page
```

## Requirements

- Chrome browser (version 88 or newer)
- That's it! No other dependencies needed.

## Troubleshooting

**Extension not showing up?**
- Make sure Developer mode is enabled
- Check that you selected the right folder (the one with manifest.json)

**Button not working?**
- Reload the extension after making changes
- Check the browser console (F12) for any errors
- Make sure you're on a page with actual form fields

**Fields not filling?**
- Some sites use weird field names that don't match common patterns
- The extension works best on standard HTML forms
- Try it on different job sites to see what works

**Can't access a page?**
- Some pages like `chrome://` pages can't be accessed by extensions
- Try it on regular websites with job application forms

## Notes

- This extension only fills visible fields (skips hidden ones)
- It triggers input and change events so form validation should work
- It won't submit forms automatically - you still need to review and submit yourself

## Future Ideas

If I had more time, I'd add:
- An options page to save multiple profiles
- Better field detection for more sites
- Ability to customize which fields to fill
- Save your info in Chrome storage instead of hardcoding

## Optional Bonus: Demo Video

A short 2-3 minute demo video showing the extension in action is optional but appreciated. See `DEMO-VIDEO-GUIDE.md` for tips on recording a great demo.

**What to show in the video:**
- Loading the extension in Chrome
- Opening a job application form (or test form)
- Clicking the extension icon and "Autofill Form" button
- Showing fields filling automatically
- Brief explanation of how it works

## Assignment Details

**Timebox:** 3-4 hours  
**Focus:** Working functionality and clarity > extra features

### What We're Looking For

✅ **JavaScript fundamentals** - Clean ES6+ code, proper functions, good practices  
✅ **DOM selection and manipulation** - Finding elements, filling values, triggering events  
✅ **Chrome Extension basics** - Manifest V3, content scripts, popup, message passing  
✅ **Clean, readable code** - Well-organized, commented, easy to understand  
✅ **Practical problem-solving** - Smart field detection, handling edge cases  

### How This Project Meets the Criteria

**JavaScript Fundamentals:**
- Uses ES6+ features (arrow functions, const/let, template literals)
- Proper function organization and separation of concerns
- Error handling and edge case management

**DOM Selection & Manipulation:**
- `document.querySelectorAll()` for finding form fields
- Multiple attribute checking (name, id, placeholder, aria-label)
- Event dispatching (`input` and `change` events) for form validation
- Hidden field filtering using `offsetParent`

**Chrome Extension Basics:**
- Manifest V3 configuration
- Content scripts for page interaction
- Popup UI with action button
- Message passing between popup and content script
- Proper permissions (`tabs`, `host_permissions`)

**Clean, Readable Code:**
- Clear function names (`isNameField`, `autofillJobForm`)
- Helpful comments explaining the logic
- Consistent code style
- Well-organized file structure

**Practical Problem-Solving:**
- Flexible field detection using multiple heuristics
- Case-insensitive matching for better compatibility
- Works across different websites without site-specific code
- Handles various input types and textareas

## License

This was built for a coding assignment. Feel free to use it or modify it however you want.

---

**Built with:** Plain JavaScript, Chrome Extensions API (Manifest V3), and lots of coffee ☕
