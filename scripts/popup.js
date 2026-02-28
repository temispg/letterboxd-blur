const toggle = document.getElementById("blurToggle");
const statusText = document.getElementById("statusText");

// Load saved state
chrome.storage.sync.get("blurEnabled", (data) => {
  const enabled = data.blurEnabled !== false; // default true
  toggle.checked = enabled;
  updateStatus(enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ blurEnabled: enabled });
  updateStatus(enabled);
});

function updateStatus(enabled) {
  statusText.textContent = enabled ? "Extension is active" : "Extension is paused";
  statusText.style.color = enabled ? "#678" : "#ff6666";
}
