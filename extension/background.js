// Background script for handling GitHub uploads

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "uploadToGitHub") {
    fetch("http://localhost:3000/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message.data),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Upload response:", data);
        sendResponse({ success: true, data });
      })
      .catch((error) => {
        console.error("Upload failed:", error);
        sendResponse({ success: false, error });
      });

    return true; // Keep the message channel open for async response
  }
});
