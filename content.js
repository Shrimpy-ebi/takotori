// Renames "hololive English" to "Tako Tori Ch. Hololive EN" on YouTube only for @hololiveEnglish

const OLD_NAMES = ["hololive English", "Hololive English", "hololive english"];
const NEW_NAME = "Tako Tori Ch. Hololive EN";

function renameText(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    for (const name of OLD_NAMES) {
      if (node.textContent.includes(name)) {
        node.textContent = node.textContent.split(name).join(NEW_NAME);
      }
    }
  }
}

function applyChanges() {
  document.querySelectorAll(
    "yt-formatted-string, #channel-name, #owner-name, span, a, h1, h2, h3"
  ).forEach((el) => {
    if (OLD_NAMES.some((n) => el.textContent.includes(n))) {
      renameText(el);
    }
  });
}

// Watch for YouTube's dynamic content updates
const observer = new MutationObserver(() => {
  clearTimeout(window._takoTimer);
  window._takoTimer = setTimeout(applyChanges, 150);
});

observer.observe(document.body, { childList: true, subtree: true, characterData: true });

// Run on load and after short delays for slow-loading elements
applyChanges();
setTimeout(applyChanges, 800);
setTimeout(applyChanges, 2000);

// Re-run when YouTube navigates between pages (it's a SPA)
window.addEventListener("yt-navigate-finish", () => setTimeout(applyChanges, 300));
