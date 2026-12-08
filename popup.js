document.addEventListener('DOMContentLoaded', () => {
  // Check the current active tab
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentUrl = tabs[0].url;

    // Stop execution if not on GitHub
    if (!currentUrl || !currentUrl.includes("github.com")) {
      document.body.innerHTML = `
        <div style="text-align: center; padding: 10px; color: #57606a;">
          This extension only works on GitHub.
        </div>`;
      return;
    }

    // If on GitHub, proceed with the normal search bar logic
    const input = document.getElementById('searchInput');
    const button = document.getElementById('searchBtn');

    input.focus();

    function performSearch() {
      const query = input.value.trim();
      if (query) {
        const url = `https://github.com/search?q=${encodeURIComponent(query)}&type=repositories&s=stars&o=desc`;
        
        // Updates the current tab instead of opening a new one
        chrome.tabs.update({ url: url }); 
        
        // Closes the popup window automatically
        window.close(); 
      }
    }

    button.addEventListener('click', performSearch);

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  });
});