
 async function callGemini(apiKey, wpm, text) {
    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `The user is typing at ${wpm} WPM which is too slow. 
                               The last thing they typed was: "${text}". 
                               Give them one savage, funny roast in one sentence 
                               based on both their speed AND what they're typing.`
                    }]
                }]
            })
        }
    )
    const data = await response.json()
    return data.candidates[0].content.parts[0].text
}chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    chrome.storage.sync.get(['apiKey'], function(result) {
        let apiKey = result.apiKey
       
        // Gemini call goes here
        // sendResponse goes here too
    })
    return true // keep channel open
})