// Your default info - change these to your own details
const DEFAULT_PROFILE = {
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 555 123 4567",
  skills: "JavaScript (ES6+), Chrome Extensions, DOM manipulation, APIs, HTML, CSS"
};

function setStatus(message, type = "ok") {
  const statusEl = document.getElementById("status");
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("autofillBtn");

  btn.addEventListener("click", () => {
    // Get the current tab and send autofill request
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const [activeTab] = tabs;
      if (!activeTab || !activeTab.id) {
        setStatus("No active tab found.", "error");
        return;
      }

      // Send message to content script to fill the form
      chrome.tabs.sendMessage(
        activeTab.id,
        { type: "AUTOFILL_JOB_FORM", payload: DEFAULT_PROFILE },
        (response) => {
          if (chrome.runtime.lastError) {
            setStatus("Cannot access this page. Try a job form page.", "error");
            return;
          }

          if (response && response.filledCount != null) {
            if (response.filledCount > 0) {
              const plural = response.filledCount > 1 ? "s" : "";
              setStatus(`Autofilled ${response.filledCount} field${plural}.`);
            } else {
              setStatus("No matching fields found on this page.", "error");
            }
          } else {
            setStatus("No response from page script.", "error");
          }
        }
      );
    });
  });
});


