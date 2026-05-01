let keyTimestamps = []
let currentWpm = 0
let wpmThreshold = 40 
let activeElement = null
let isEnabled = true
chrome.storage.sync.get(['wpmThreshold', 'isEnabled'], function(result) {
    if (result.wpmThreshold) wpmThreshold = result.wpmThreshold
    if (result.isEnabled !== undefined) isEnabled = result.isEnabled
})
document.addEventListener('input', function(e) {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
        keyTimestamps.push(Date.now())
    }
})
document.addEventListener('focus', function(e) {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
        activeElement = e.target
    }
}, true)



setInterval(function() {
    let now = Date.now()
    let tenSecondsAgo = now - 10000
    
    // clean up old timestamps we don't need
    keyTimestamps = keyTimestamps.filter(t => t > tenSecondsAgo)
    
    // calculate WPM
    currentWpm = Math.round(keyTimestamps.length / 5 / (10/60))

    console.log("Current WPM:", currentWpm)
  if(isEnabled) {
    if (currentWpm < wpmThreshold && currentWpm > 0) {
        showWarning()
        let deficit = wpmThreshold - currentWpm
        let charsToDelete = Math.ceil(deficit / 10)
        deleteCharacters(charsToDelete)
        
        // sendMessage ONLY here inside threshold check
        let text = activeElement ? activeElement.value : ''
        let last10Words = text.split(' ').slice(-10).join(' ')
        chrome.runtime.sendMessage(
            { wpm: currentWpm, text: last10Words },
            function(response) {
                if (response && response.roast) showRoast(response.roast)
            }
        )
    } else {
        hideWarning()
    }
}
}, 1000)

function deleteCharacters(count) {
    if (!activeElement) return  // null check - nobody typing yet
    
    let value = activeElement.value  // get current text
    activeElement.value = value.slice(0, -count)  // remove last X characters
}
function showWarning() {
    // don't create duplicate overlays
    if (document.getElementById('type-trap-warning')) return

    let warning = document.createElement('div')
    warning.id = 'type-trap-warning'
    warning.innerHTML = '⚠️ TYPE FASTER OR LOSE YOUR WORK'
    warning.style.cssText = `
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        background: #ff4444;
        color: white;
        padding: 12px 24px;
        font-family: monospace;
        font-size: 18px;
        font-weight: bold;
        z-index: 999999;
        border-radius: 0 0 8px 8px;
        animation: pulse 0.5s infinite;
    `
    document.body.appendChild(warning)
}
function showRoast(text) {
    // remove old roast first
    let old = document.getElementById('type-trap-roast')
    if (old) old.remove()

    let roast = document.createElement('div')
    roast.id = 'type-trap-roast'
    roast.innerHTML = '😈 ' + text
    roast.style.cssText = `
        position: fixed;
        top: 60px; 
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a1a;
        color: #ff4444;
        padding: 10px 20px;
        font-family: monospace;
        font-size: 14px;
        z-index: 999999;
        border-radius: 0 0 8px 8px;
        border: 1px solid #ff4444;
    `
    document.body.appendChild(roast)
}

function hideWarning() {
    let warning = document.getElementById('type-trap-warning')
    if (warning) warning.remove()
}