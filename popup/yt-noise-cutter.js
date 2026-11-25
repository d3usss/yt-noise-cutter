const selectors = {
    PLUGIN_INACTIVE: '#plugin-inactive',
    CONTENT: '#content',
    OPEN_YOUTUBE_BUTTON: '#open-youtube',
}

console.log('yt-noise-cutter.js loaded');


/**
 * Open YouTube in a new tab when the "Open YouTube" button is clicked.
 */
function openYouTube() {
    browser.tabs.create({ url: 'https://www.youtube.com/' });
}

/**
 * Start the noise cutter by showing the content 
 * and hiding the plugin inactive message.
 */
function startNoiseCutter() {
  const pluginInactive = document.querySelector(selectors.PLUGIN_INACTIVE);
  const content = document.querySelector(selectors.CONTENT);

  if (pluginInactive) {
    pluginInactive.classList.add('hidden');
  }

  if (content) {
    content.classList.remove('hidden');
  }
}

/**
 * Check if the current tab is a YouTube tab and if 
 * the content script is loaded.
 */
async function noiseCutterCanStart() {
    const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab?.id) return;
}

/**
 * Check if the content script is loaded in the current t
 * ab and start the noise cutter if it is.
 * If the content script is not loaded, 
 * it will log a message to the console.
 */
async function checkContentScript() {
  await noiseCutterCanStart();

  try {
    const response = await browser.tabs.sendMessage(tab.id, { type: "PING" });
    if (response?.type === "CONTENT_SCRIPT_READY") {
      startNoiseCutter();
    }
  } catch (error) {
    console.log("You are not in YouTube.");

    // Add event listener to the "Open YouTube" button
    document
    .querySelector(selectors.OPEN_YOUTUBE_BUTTON)
    ?.addEventListener('click', openYouTube);  
  }
}

checkContentScript();
