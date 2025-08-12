// Content script to extract repository details from the current GitHub page
(function () {
  function getRepoInfo() {
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    if (pathParts.length >= 2) {
      return {
        owner: pathParts[0],
        repo: pathParts[1]
      };
    }
    return null;
  }

  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "getRepoInfo") {
      const info = getRepoInfo();
      sendResponse(info);
    }
  });
})();
