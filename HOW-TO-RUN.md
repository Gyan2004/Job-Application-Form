# How to Run the Extension

## Quick Steps

### 1. Load the Extension (First Time Only)

1. Chrome should have opened to `chrome://extensions/` - if not, go there manually
2. **Enable Developer mode** (toggle switch in top-right)
3. Click **"Load unpacked"** button
4. Navigate to and select: `C:\Users\Dell\OneDrive\Desktop\Project`
5. The extension should appear in your list ✅

### 2. Test It Right Now

1. The test form should be open in another tab - if not, open `test-extension.html` in Chrome
2. Click the **extension icon** in Chrome's toolbar (puzzle piece icon 🧩)
3. Click **"Autofill Form"** button
4. Watch all 4 fields fill automatically!

### 3. Try It on Real Sites

- Go to LinkedIn job applications
- Go to Indeed applications  
- Go to any company's career page
- Use the extension on any job application form

## What Should Happen

When you click "Autofill Form":
- ✅ Full Name field → fills with "John Doe"
- ✅ Email field → fills with "john.doe@example.com"  
- ✅ Phone field → fills with "+1 555 123 4567"
- ✅ Skills field → fills with skills text
- ✅ Status message shows: "Autofilled 4 fields."

## Customize Your Info

Before submitting, edit `scripts/popup.js`:

```javascript
const DEFAULT_PROFILE = {
  fullName: "Your Real Name",
  email: "your.real.email@example.com",
  phone: "+1 555 123 4567",
  skills: "Your actual skills here"
};
```

Then reload the extension in `chrome://extensions/` (click the reload icon).

## Troubleshooting

**Extension icon not showing?**
- Check if it's enabled (toggle switch ON)
- Pin it: Click 🧩 → Find "Job Application Autofiller" → Click pin icon

**Button does nothing?**
- Reload extension: `chrome://extensions/` → Click reload icon
- Check console: Press F12 → Look for red errors

**Fields not filling?**
- Make sure you're on a page with form fields
- Some sites use non-standard field names
- Try the test form first to verify it works

---

**Ready to go!** The extension is loaded and ready to use. 🚀

