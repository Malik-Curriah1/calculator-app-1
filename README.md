# Calculator PWA

A modern, responsive calculator Progressive Web App built with React and Vite. Features expression parsing, history management, and offline support.

## Features

- **Expression Parser**: Supports `+`, `-`, `*`, `/`, parentheses `()`, and decimal numbers
- **Smart Input**: Expression persists until AC is pressed, evaluates only on `=`
- **History Management**: Tracks calculations with individual delete buttons
- **Parentheses Support**: Full support for complex expressions
- **Undo Functionality**: DEL button to remove last character
- **PWA Support**: Installable, works offline
- **Responsive Design**: Mobile-friendly with yellow theme
- **Accessibility**: ARIA labels, keyboard support

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Usage

### Basic Operations
- Click number buttons to input numbers
- Use `+`, `-`, `*`, `/` for arithmetic operations
- Use `(` and `)` for grouping expressions
- Press `=` to evaluate the expression
- Press `AC` to clear everything
- Press `DEL` to remove the last character

### History
- All calculations are saved to history when `=` is pressed
- Click any history item to recall that expression
- Use the `×` button to delete individual history items
- Use `Clear` to remove all history

### Keyboard Support
- Numbers: `0-9`
- Operators: `+`, `-`, `*`, `/`
- Parentheses: `(`, `)`
- Evaluate: `Enter` or `=`
- Clear: `Escape` or `AC`
- Delete: `Backspace` or `DEL`

## Architecture

### Components
- `Calculator.jsx` - Main calculator component
- `useHistory.js` - Custom hook for history management

### Parser
- `parser.js` - Recursive-descent expression parser
- Supports operator precedence: `()` > `*`/`/` > `+`/`-`
- Error handling for invalid expressions

### Styling
- `Calculator.css` - Component-specific styles
- `index.css` - Global styles and theme
- Responsive design with CSS Grid/Flexbox

## PWA Features

- **Installable**: Add to home screen on mobile/desktop
- **Offline Support**: Works without internet connection
- **App-like Experience**: Standalone display mode
- **Auto-updates**: Automatically updates when new version is available

## Development

### Project Structure
```
src/
├── components/
│   ├── Calculator.jsx
│   └── Calculator.css
├── hooks/
│   └── useHistory.js
├── lib/
│   ├── parser.js
│   └── parser.test.js
└── main.jsx
```

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Building
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License - feel free to use this project for learning or as a starting point for your own calculator app.