chrome.storage.sync.get(['wpmThreshold', 'apiKey', 'isEnabled'], function(result) {
    document.getElementById("wpm").value = result.wpmThreshold
    document.getElementById("apiKey").value = result.apiKey
    document.getElementById("toggle").checked = result.isEnabled
});


document.getElementById("save").addEventListener("click", function() {
    wpmThreshold = document.getElementById("wpm").value
    apiKey = document.getElementById("apiKey").value
    isEnabled = document.getElementById("toggle").checked;
chrome.storage.sync.set({ wpmThreshold, apiKey, isEnabled })

});