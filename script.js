import { EmojiVocabulary } from './emojiVocabulary.js';

// Create combined vocabulary for encoding and reverse mapping for decoding
const encodeMap = {
    ...EmojiVocabulary.specialTokens,
    ...EmojiVocabulary.numbers,
    ...EmojiVocabulary.uppercase,
    ...EmojiVocabulary.lowercase,
    ...EmojiVocabulary.specialChars
};

const decodeMap = Object.fromEntries(
    Object.entries(encodeMap).map(([key, value]) => [value, key])
);

// Tokenizer functions
function encodeText() {
    const input = document.getElementById('inputText').value;
    const tokens = [];
    
    // Add <BOS> token at the beginning
    tokens.push(encodeMap['<BOS>']);
    
    for (const char of input) {
        if (encodeMap[char]) {
            tokens.push(encodeMap[char]);
        } else {
            tokens.push(encodeMap['<UNK>'] || '❓'); // Unknown token
        }
    }
    
    // Add <EOS> token at the end
    tokens.push(encodeMap['<EOS>']);
    
    const output = tokens.join('');
    document.getElementById('outputText').textContent = output;
    updateCounts();
}

function decodeText() {
    const input = document.getElementById('inputText').value;
    const tokens = [];
    
    // Handle multi-character emojis properly
    for (const emoji of input) {
        if (decodeMap[emoji]) {
            const decodedChar = decodeMap[emoji];
            // Skip <BOS> and <EOS> tokens in decoded output
            if (decodedChar !== '<BOS>' && decodedChar !== '<EOS>') {
                tokens.push(decodedChar);
            }
        } else {
            // Skip unknown emojis or add a placeholder
            tokens.push('?');
        }
    }
    
    const output = tokens.join('');
    document.getElementById('outputText').textContent = output;
    updateCounts();
}

function updateCounts() {
    const inputText = document.getElementById('inputText').value;
    const outputText = document.getElementById('outputText').textContent;
    
    document.getElementById('inputCount').textContent = `${inputText.length} characters`;
    document.getElementById('outputCount').textContent = `${[...outputText].length} tokens`;
}

function clearAll() {
    document.getElementById('inputText').value = '';
    document.getElementById('outputText').textContent = '';
    updateCounts();
}

function loadExample() {
    const exampleText = "Hello World! 123\nThis is a test message with special chars: @#$%";
    document.getElementById('inputText').value = exampleText;
    encodeText();
}

function copyText(elementId) {
    const element = document.getElementById(elementId);
    const text = elementId === 'inputText' ? element.value : element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!');
    }).catch(() => {
        showNotification('Failed to copy text', 'error');
    });
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Make functions globally available for onclick handlers
window.encodeText = encodeText;
window.decodeText = decodeText;
window.clearAll = clearAll;
window.loadExample = loadExample;
window.copyText = copyText;

// Update counts on input
document.getElementById('inputText').addEventListener('input', updateCounts);

// Initialize counts
updateCounts();