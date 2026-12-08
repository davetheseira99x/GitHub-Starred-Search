# GitHub Star Search (v1.1)

**GitHub Star Search** is a lightweight Manifest V3 Chrome Extension that lets you instantly search GitHub repositories sorted by **Most Stars**—saving you the extra clicks every time you look for top open-source projects.

## ✨ Key Features

* **⚡ Instant Star-Sorted Search:** Automatically formats your query to search GitHub repositories sorted by stars in descending order (`s=stars&o=desc`).
* **⌨️ Keyboard-First Workflow:** Open the popup anywhere on GitHub with `Ctrl+Shift+K` (Windows/Linux) or `Command+Shift+K` (Mac). The search input auto-focuses so you can type and hit `Enter` immediately.
* **🔄 Same-Tab Navigation:** Updates your current GitHub tab directly and closes the popup automatically to keep your tab bar clean.
* **🛡️ GitHub-Only Guard:** Checks the active tab and cleanly notifies you if you're not currently on `github.com`.
* **🎨 Native GitHub Styling:** Styled with GitHub's native color palette and system font stack for a seamless look and feel.

## 🚀 Installation (Developer Mode)

1. Download or clone this repository to your local machine.
2. Ensure the filenames match `manifest.json` (`manifest.json`, `popup.html`, and `popup.js`).
3. Open Google Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the project folder.

## 📖 Usage

1. Navigate to any page on [github.com](https://github.com).
2. Click the **GitHub Star Search** extension icon or press `Ctrl+Shift+K` (`Cmd+Shift+K` on Mac).
3. Type your search query and press **Enter** (or click **Search (Most Stars)**).

## 📁 Project Structure

```
├── manifest.json   # Extension configuration (Manifest V3, permissions, keyboard shortcut)
├── popup.html      # Minimal GitHub-styled search popup UI
├── popup.js        # Active tab check, URL builder, and Enter-key search handler
└── README.md       # Project documentation
```

## 🔒 Permissions Used

* `activeTab`: Required to check whether your current tab is on `github.com` and update it with the star-sorted search URL.

## 🛠️ Customization

* **Keyboard Shortcut:** You can change the default `Ctrl+Shift+K` / `Command+Shift+K` shortcut anytime at `chrome://extensions/shortcuts`, or by editing `suggested_key` in `manifest.json`.