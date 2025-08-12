document.addEventListener("DOMContentLoaded", () => {
  const repoInput = document.getElementById("repoUrl");
  const languageSelect = document.getElementById("language");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const statusEl = document.getElementById("status");

  analyzeBtn.addEventListener("click", () => {
    const repoUrl = repoInput.value.trim();
    const language = languageSelect.value;

    if (!repoUrl) {
      statusEl.textContent = "Please enter a repository URL.";
      statusEl.style.color = "red";
      return;
    }

    statusEl.textContent = "Sending to backend...";
    statusEl.style.color = "blue";

    chrome.runtime.sendMessage(
      {
        action: "analyzeRepo",
        repoUrl,
        language
      },
      (response) => {
        if (response && response.success) {
          statusEl.textContent = "Analysis complete! Check the console.";
          statusEl.style.color = "green";
          console.log("Backend response:", response.data);
        } else {
          statusEl.textContent = "Failed to analyze.";
          statusEl.style.color = "red";
        }
      }
    );
  });
});
