// Helper functions to detect form fields on job application pages
// Checks common field names, IDs, placeholders, and labels

function stringIncludes(haystack, needles) {
  if (!haystack) return false;
  const lower = haystack.toLowerCase();
  return needles.some((n) => lower.includes(n));
}

function isNameField(input) {
  const attrBundle = [
    input.name,
    input.id,
    input.placeholder,
    input.getAttribute("aria-label"),
  ]
    .filter(Boolean)
    .join(" ");

  return stringIncludes(attrBundle, ["full name", "your name", "name"]);
}

function isEmailField(input) {
  if (input.type === "email") return true;
  const attrBundle = [
    input.name,
    input.id,
    input.placeholder,
    input.getAttribute("aria-label"),
  ]
    .filter(Boolean)
    .join(" ");

  return (
    input.type === "text" &&
    stringIncludes(attrBundle, ["email", "e-mail", "mail"])
  );
}

function isPhoneField(input) {
  if (input.type === "tel") return true;
  const attrBundle = [
    input.name,
    input.id,
    input.placeholder,
    input.getAttribute("aria-label"),
  ]
    .filter(Boolean)
    .join(" ");

  return stringIncludes(attrBundle, [
    "phone",
    "mobile",
    "contact number",
    "telephone",
  ]);
}

function isSkillsField(el) {
  const attrBundle = [
    el.name,
    el.id,
    el.placeholder,
    el.getAttribute && el.getAttribute("aria-label"),
  ]
    .filter(Boolean)
    .join(" ");

  return stringIncludes(attrBundle, [
    "skills",
    "experience",
    "summary",
    "about you",
    "about me",
    "profile",
  ]);
}

function autofillJobForm(profile) {
  let filledCount = 0;

  // Get all text inputs and textareas on the page
  const inputs = Array.from(
    document.querySelectorAll("input[type='text'], input[type='email'], input[type='tel'], input:not([type])")
  );
  const textareas = Array.from(document.querySelectorAll("textarea"));

  // Fill name, email, and phone fields
  inputs.forEach((input) => {
    // Skip hidden fields
    if (!input.offsetParent) return;

    if (isNameField(input)) {
      input.value = profile.fullName;
      // Trigger events so form validation works
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      filledCount++;
    } else if (isEmailField(input)) {
      input.value = profile.email;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      filledCount++;
    } else if (isPhoneField(input)) {
      input.value = profile.phone;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      filledCount++;
    }
  });

  // Fill skills/experience fields (can be textarea or input)
  [...textareas, ...inputs].forEach((el) => {
    if (!el.offsetParent) return;
    if (isSkillsField(el)) {
      el.value = profile.skills;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      filledCount++;
    }
  });

  return filledCount;
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message && message.type === "AUTOFILL_JOB_FORM") {
    const filledCount = autofillJobForm(message.payload || {});
    sendResponse({ filledCount });
  }
  return true; // Keep channel open for async response
});


