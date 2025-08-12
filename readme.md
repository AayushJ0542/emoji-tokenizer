# 🎭 Emoji Tokenizer

A modern web-based tokenizer that converts text into emoji tokens and back, built with vanilla JavaScript. Perfect for demonstrating tokenization concepts or creating unique text representations using emojis.
 
## 🌐 Live Demo

**Demo:** [https://aayushj0542.github.io/emoji-tokenizer/](https://aayushj0542.github.io/emoji-tokenizer/)

![Emoji Tokenizer Demo](https://img.shields.io/badge/Demo-Live-brightgreen)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![HTML5](https://img.shields.io/badge/HTML-5-orange)
![CSS3](https://img.shields.io/badge/CSS-3-blue)

## ✨ Features

- **🔄 Bidirectional Conversion**: Encode text to emojis and decode emojis back to text
- **🚀 Automatic Sequence Markers**: Adds `<BOS>` (🚀) and `<EOS>` (🏁) tokens for proper sequence boundaries
- **📊 Real-time Counting**: Shows character count for input and token count for output
- **📋 Copy Functionality**: One-click copying of input and output text
- **🎯 Clean UI**: Modern, responsive interface inspired by OpenAI's tokenizer
- **🔤 Comprehensive Vocabulary**: Supports 101+ tokens including:
  - Letters (uppercase & lowercase)
  - Numbers (0-9)
  - Special characters and symbols
  - Special tokens (`<BOS>`, `<EOS>`, `<UNK>`, `<PAD>`, `<SEP>`, `<MASK>`)

## 🏗️ Project Structure

```
emoji-tokenizer/
├── index.html              # Main HTML structure
├── styles.css              # All styling and responsive design
├── script.js               # Core tokenizer logic and event handlers
├── emojiVocabulary.js       # Emoji vocabulary mappings
└── README.md               # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- Modern web browser with ES6 module support
- Local web server (recommended for development)

### Installation

1. **Clone or download** all project files to a directory
2. **Ensure all files** are in the same folder
3. **Open in browser**:
   ```bash
   # Option 1: Direct file opening
   open index.html
   
   # Option 2: Using Python server (recommended)
   python -m http.server 8000
   # Then visit http://localhost:8000
   
   # Option 3: Using Node.js server
   npx serve .
   ```

## 📖 Usage

### Encoding Text to Emojis

1. Enter your text in the **Input Text** area
2. Click **🚀 Encode to Emojis**
3. View the emoji tokens in the **Emoji Tokens** section
4. Copy the result using the **📋 Copy** button

**Example:**
```
Input:  Hello World!
Output: 🚀🇭ⓔⓛⓛⓞ🔲🇼ⓞⓡⓛⓓ❗🏁
```

### Decoding Emojis to Text

1. Paste emoji tokens in the **Input Text** area
2. Click **🔄 Decode from Emojis**
3. View the decoded text in the **Emoji Tokens** section
4. The `<BOS>` and `<EOS>` tokens are automatically removed

**Example:**
```
Input:  🚀🇭ⓔⓛⓛⓞ🔲🇼ⓞⓡⓛⓓ❗🏁
Output: Hello World!
```

### Additional Features

- **🗑️ Clear All**: Removes all text from input and output
- **📝 Load Example**: Loads a sample text to demonstrate the tokenizer
- **Real-time counting**: Character and token counts update automatically

## 🎯 Vocabulary Reference

The tokenizer uses a comprehensive vocabulary with 101+ tokens:

### Special Tokens
- `<BOS>` → 🚀 (Beginning of Sequence)
- `<EOS>` → 🏁 (End of Sequence)
- `<UNK>` → ❓ (Unknown Token)
- `<PAD>` → ⬜ (Padding)
- `<SEP>` → 🔸 (Separator)
- `<MASK>` → 🎭 (Mask Token)

### Character Mappings
- **Numbers**: `0-9` → `0️⃣-9️⃣`
- **Uppercase**: `A-Z` → `🅰️, 🅱️, ©️, 🇩...`
- **Lowercase**: `a-z` → `ⓐ, ⓑ, ⓒ, ⓓ...`
- **Special Chars**: `!@#$%...` → `❗🔄#️⃣💲💯...`
- **Whitespace**: `space` → 🔲, `newline` → ⤵️, `tab` → ➡️➡️

## 🛠️ Technical Details

### Architecture
- **Modular Design**: Separated concerns across multiple files
- **ES6 Modules**: Uses modern JavaScript import/export
- **No Dependencies**: Pure vanilla JavaScript, HTML, and CSS
- **Responsive**: Mobile-friendly responsive design

### Browser Compatibility
- Chrome 61+
- Firefox 60+
- Safari 10.1+
- Edge 16+

### Performance
- **Fast Processing**: Handles large texts efficiently
- **Memory Efficient**: Minimal memory footprint
- **Real-time Updates**: Instant feedback on user input

## 🎨 Customization

### Adding New Tokens
Edit `emojiVocabulary.js` to add new character mappings:

```javascript
export const EmojiVocabulary = {
    // Add new categories or modify existing ones
    customTokens: {
        '€': '💶',
        '£': '💷',
        // ... more mappings
    }
};
```

### Styling Changes
Modify `styles.css` to customize the appearance:
- Colors and gradients
- Layout and spacing
- Animations and transitions
- Responsive breakpoints

### Functionality Extensions
Extend `script.js` to add new features:
- Export/import functionality
- Batch processing
- Custom vocabulary loading
- API integration

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow ES6+ JavaScript standards
- Maintain responsive design principles
- Add comments for complex logic
- Test across different browsers

## 📝 Use Cases

- **Educational**: Demonstrate tokenization concepts
- **Fun Projects**: Create emoji-encoded messages
- **Research**: Study text representation methods
- **Prototyping**: Quick tokenization for NLP experiments
- **Art**: Generate unique visual text representations

## 🔮 Future Enhancements

- [ ] Batch file processing
- [ ] Custom vocabulary upload
- [ ] Export results to various formats
- [ ] API endpoint creation
- [ ] Advanced tokenization strategies
- [ ] Multi-language support
- [ ] Token frequency analysis

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by OpenAI's tokenizer interface
- Emoji mappings designed for comprehensive text coverage
- Built with modern web standards for optimal performance

---

**Made with ❤️ for the developer community**

For questions, suggestions, or contributions, please open an issue or submit a pull request!