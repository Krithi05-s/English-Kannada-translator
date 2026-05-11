document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('inputText');
    const outputText = document.getElementById('outputText');
    const btnEngToKan = document.getElementById('btnEngToKan');
    const btnKanToEng = document.getElementById('btnKanToEng');
    const btnCopy = document.getElementById('btnCopy');

    // Copy to clipboard functionality
    btnCopy.addEventListener('click', async () => {
        if (!outputText.value) return;
        
        try {
            await navigator.clipboard.writeText(outputText.value);
            const originalText = btnCopy.innerHTML;
            // Show checkmark icon
            btnCopy.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!';
            
            setTimeout(() => {
                btnCopy.innerHTML = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    });

    async function translateText(text, fromLang, toLang, btn) {
        try {
            // Update UI state to loading
            btn.innerHTML = '<span>Translating...</span>';
            btn.disabled = true;
            btn.style.opacity = '0.7';
            btn.style.cursor = 'not-allowed';
            outputText.value = '';
            outputText.placeholder = 'Translating...';

            // Using MyMemory free translation API
            const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();
            
            // Check if translation is successful
            if (data.responseStatus === 200) {
                outputText.value = data.responseData.translatedText;
            } else {
                throw new Error(data.responseDetails || 'Translation failed');
            }
        } catch (error) {
            console.error('Translation error:', error);
            outputText.value = `Error: ${error.message}. Please try again later.`;
        } finally {
            // Restore button state
            btn.innerHTML = btn.id === 'btnEngToKan' ? '<span>English &rarr; Kannada</span>' : '<span>Kannada &rarr; English</span>';
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
            outputText.placeholder = 'Translation will appear here...';
        }
    }

    btnEngToKan.addEventListener('click', () => {
        const text = inputText.value.trim();
        if (!text) return;
        translateText(text, 'en', 'kn', btnEngToKan);
    });

    btnKanToEng.addEventListener('click', () => {
        const text = inputText.value.trim();
        if (!text) return;
        translateText(text, 'kn', 'en', btnKanToEng);
    });
});
