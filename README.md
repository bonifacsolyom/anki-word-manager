# Anki Word Manager

A React application that helps you learn German vocabulary by integrating with Anki. It automatically generates English translations and example sentences for German words using Google's Gemini 3.1 Flash Lite model.

## Features

- Add German words to your Anki deck with auto-generated translations and examples
- Edit translations and example sentences directly in the interface
- Regenerate translations or examples with custom instructions
- Seamless integration with Anki via AnkiConnect

## Prerequisites

- Node.js and npm
- Anki with [AnkiConnect](https://ankiweb.net/shared/info/2055492159) add-on installed
- A Gemini API key (from [Google AI Studio](https://aistudio.google.com/apikey))

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with your Gemini API key
   (the `REACT_APP_` prefix is required by Create React App):
   ```bash
   REACT_APP_GEMINI_API_KEY=your_key_here
   ```
4. Make sure Anki is running and AnkiConnect is properly installed
5. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. Enter a German word in the input field
2. The app will automatically generate an English translation and an example sentence
3. Click the refresh button (🔄) to regenerate the translation or example
4. Click any text to edit it manually
5. Click the X button to delete an entry

## Development

Built with:
- React + TypeScript
- Google Gemini API
- AnkiConnect

## License

MIT
