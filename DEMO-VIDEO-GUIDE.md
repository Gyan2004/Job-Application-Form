# Demo Video Guide

## Quick Overview

Record a 2-3 minute video showing your Chrome extension in action. Keep it simple and focused on demonstrating the core functionality.

## What to Include

### 1. Introduction (10-15 seconds)
- Quick intro: "This is my Job Application Autofill Chrome Extension"
- Brief mention: "It automatically fills common job application fields"

### 2. Loading the Extension (20-30 seconds)
- Show `chrome://extensions/` page
- Enable Developer mode
- Click "Load unpacked" and select the project folder
- Extension appears in the list

### 3. Demo on Test Form (30-45 seconds)
- Open `test-extension.html` or `test-form.html`
- Show the empty form fields
- Click the extension icon in toolbar
- Click "Autofill Form" button
- Show all fields filling automatically
- Point out the status message

### 4. Demo on Real Site (30-45 seconds)
- Navigate to a real job application page (LinkedIn, Indeed, or company site)
- Show the form before autofill
- Use the extension
- Show fields filling
- Mention it works on different sites

### 5. Quick Code Overview (20-30 seconds)
- Briefly show the file structure
- Maybe highlight the field detection logic in `content.js`
- Show the popup code in `popup.js`
- Keep it short - just show you understand the code

### 6. Wrap Up (10 seconds)
- "That's it! The extension is ready to use."
- Thank you message

**Total: ~2-3 minutes**

## Recording Tips

### Tools
- **Windows:** Use built-in Game Bar (Win + G) or OBS Studio (free)
- **Mac:** Use QuickTime or ScreenFlow
- **Online:** Loom, Screencastify (Chrome extension)

### Best Practices
- **Clear audio:** Use a good microphone or headset
- **Good lighting:** Make sure your screen is visible
- **Steady pace:** Don't rush, but keep it moving
- **Zoom in:** Use browser zoom (Ctrl/Cmd + Plus) to make text readable
- **Clean browser:** Close unnecessary tabs, use a clean profile if possible
- **Practice first:** Record a test run to check audio/video quality

### What to Avoid
- ❌ Don't show personal information (use test data)
- ❌ Don't make it too long (keep under 3 minutes)
- ❌ Don't rush through steps
- ❌ Don't skip showing the actual form filling

## Script Outline

```
[0:00-0:15] Intro
"Hi! This is my Job Application Autofill Chrome Extension. 
It helps save time by automatically filling common job application 
fields with one click."

[0:15-0:45] Loading Extension
"Let me show you how to load it. First, I'll go to chrome://extensions, 
enable Developer mode, and load the unpacked extension from my project folder."

[0:45-1:30] Test Form Demo
"Now let's test it on a test form. I'll click the extension icon, 
click 'Autofill Form', and watch as all the fields fill automatically. 
You can see the status message confirms 4 fields were filled."

[1:30-2:15] Real Site Demo
"Let's try it on a real job application site. Here's a form on [site name]. 
Same process - click the extension, click the button, and the fields fill. 
It works across different websites because it uses flexible field detection."

[2:15-2:45] Code Overview
"The code is clean and well-organized. The content script detects fields 
by checking names, IDs, placeholders, and labels. The popup handles 
the button click and sends messages to the content script."

[2:45-3:00] Wrap Up
"That's the extension! It's simple, works well, and saves time when 
applying for jobs. Thanks for watching!"
```

## Editing Tips

- **Trim pauses:** Remove long silences
- **Add captions:** Optional but helpful
- **Add arrows/highlights:** Use editing tools to highlight important parts
- **Keep it simple:** Don't over-edit - natural is better

## Where to Upload

- YouTube (unlisted)
- Google Drive
- Dropbox
- Loom (if using Loom to record)
- Include the link in your submission

## Checklist

Before submitting your video:
- [ ] Video is 2-3 minutes long
- [ ] Shows extension loading
- [ ] Shows form filling on test page
- [ ] Shows form filling on real site
- [ ] Audio is clear
- [ ] Screen is readable
- [ ] No personal information shown
- [ ] Demonstrates all core features

---

**Remember:** The video is optional but can really help show your work. Don't stress about perfection - just show it working! 🎥

