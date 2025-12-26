# 🚀 Quick Start - Load & Test Extension

## ⚡ Fast Setup (3 Steps)

### Step 1: Generate Icons (30 seconds)
- The `generate-icons.html` file should be open in Chrome
- Click **"Download All Icons"** button
- The icons will download automatically
- Move them to the `icons/` folder (replace the empty placeholder files)

### Step 2: Load Extension (1 minute)
1. Open Chrome and go to: `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **"Load unpacked"**
4. Navigate to and select: `C:\Users\Dell\OneDrive\Desktop\Project`
5. ✅ Extension loaded!

### Step 3: Test It! (30 seconds)
- The `test-form.html` should be open in Chrome
- Click the extension icon in Chrome's toolbar (🧩 puzzle piece icon)
- Click **"Autofill Form"** button
- 🎉 Watch all fields fill automatically!

## 📋 What to Expect

When you click "Autofill Form":
- ✅ Full Name field fills with "John Doe"
- ✅ Email field fills with "john.doe@example.com"
- ✅ Phone field fills with "+1 555 123 4567"
- ✅ Skills field fills with skills text
- ✅ Status message shows: "Autofilled 4 fields."

## 🎯 Test on Real Sites

Try it on actual job application forms:
- LinkedIn job applications
- Indeed applications
- Company career pages
- Any site with standard HTML form fields

## 🔧 Customize Your Info

Edit `scripts/popup.js` and change the `DEFAULT_PROFILE` object:
```javascript
const DEFAULT_PROFILE = {
  fullName: "Your Name",
  email: "your.email@example.com",
  phone: "+1 555 123 4567",
  skills: "Your skills here"
};
```

## ❓ Troubleshooting

**Extension icon not showing?**
- Check if extension is enabled (toggle switch ON)
- Pin it: Click 🧩 → Find extension → Click pin icon

**Button not working?**
- Reload extension: `chrome://extensions/` → Click reload icon
- Check console: Press F12 → Look for errors

**Fields not filling?**
- Make sure you're on a page with form fields
- Some sites use non-standard field names (extension uses common patterns)

---

**Ready to submit?** Make sure you have:
- ✅ Clean code structure
- ✅ README.md with instructions
- ✅ Working extension
- ✅ (Optional) Demo video

