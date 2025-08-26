# 8-Bit Tic-Tac-Toe 🎮

A retro-styled Tic-Tac-Toe game built with React, TypeScript, and Tailwind CSS featuring an 8-bit aesthetic with pastel colors and dark mode support.

![8-Bit Tic-Tac-Toe Screenshot](https://via.placeholder.com/600x400/a5b4fc/1f2937?text=8-Bit+Tic-Tac-Toe)

## ✨ Features

- **Classic Tic-Tac-Toe gameplay** with X and O players
- **8-bit/arcade aesthetic** with pixel-perfect design
- **Pastel color theme** with light and dark mode support
- **Score tracking** with persistent localStorage
- **Series gameplay** with configurable "Best of N" (3/5/7) matches
- **Keyboard accessibility** - navigate with Tab and play with Enter/Space
- **Winning animations** with highlighted winning line
- **Responsive design** - works on mobile and desktop
- **TypeScript strict mode** with full type safety

## 🎨 Design Highlights

- **Retro fonts**: "Press Start 2P" for headings, "VT323" for body text
- **Pixel-perfect UI**: Chunky borders, 8-bit button styles with shadow effects
- **Smooth theme transitions**: Instant dark/light mode switching
- **Subtle scanline background** for authentic retro feel
- **Color-coded players**: X in darker indigo, O in darker cyan
- **Winning celebrations**: Bounce animations and pulse effects

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone or create the project
npm create vite@latest tic-tac-toe-8bit -- --template react-ts
cd tic-tac-toe-8bit

# Install dependencies
npm install
npm install -D tailwindcss postcss autoprefixer @types/react @types/react-dom
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Initialize Tailwind CSS
npx tailwindcss init -p

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests with Vitest
- `npm run lint` - Run ESLint

## 🎯 How to Play

1. **Making Moves**: Click on any empty square or use keyboard navigation (Tab + Enter/Space)
2. **Winning**: Get three of your symbols in a row, column, or diagonal
3. **Series Play**: Choose "Best of 3/5/7" for tournament-style gameplay
4. **New Round**: Start a fresh game while keeping scores
5. **Reset All**: Clear both the board and all scores
6. **Theme Toggle**: Switch between light and dark modes (top-right corner)

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Board.tsx        # 3x3 game grid
│   ├── Square.tsx       # Individual game squares
│   ├── Scoreboard.tsx   # Score display
│   ├── Controls.tsx     # Game controls (New Round, Reset, etc.)
│   ├── ThemeToggle.tsx  # Dark/light mode toggle
│   ├── Header.tsx       # App title and theme toggle
│   └── __tests__/       # Component tests
├── lib/                 # Utility functions
│   ├── calculateWinner.ts # Win detection logic
│   ├── isDraw.ts        # Draw detection
│   ├── storage.ts       # localStorage wrapper
│   ├── theme.ts         # Theme management
│   └── __tests__/       # Utility tests
├── App.tsx              # Main app component
├── main.tsx            # React entry point
└── index.css           # Global styles and CSS variables
```

## 🎨 Theming

The app uses CSS custom properties for theming:

### Light Theme
- Background: `#faf7ff` (very light lavender)
- Cards: `#f2ecff` (light lavender)
- Accent: `#6366f1` (darker indigo)
- Accent2: `#f472b6` (darker pink)
- Accent3: `#06b6d4` (darker cyan)

### Dark Theme
- Background: `#0f0f14` (dark navy)
- Cards: `#1a1b26` (dark purple-gray)
- Same accent colors for consistency

## 🧪 Testing

The project includes comprehensive tests:

```bash
npm run test
```

- **Unit tests** for game logic (`calculateWinner`, `isDraw`)
- **Integration tests** for React components
- **Accessibility testing** with React Testing Library

## 🔧 Technical Details

- **React 18** with functional components and hooks
- **TypeScript** with strict mode enabled
- **Tailwind CSS** with custom theme configuration
- **Vite** for fast development and building
- **Vitest** for testing with jsdom environment
- **ESLint** for code quality
- **localStorage** for data persistence

## 📱 Browser Support

- Modern browsers supporting ES2020+
- CSS Grid and Custom Properties
- localStorage API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass: `npm run test`
6. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning or personal projects!

## 🎮 Future Enhancements

- [ ] AI opponent with difficulty levels
- [ ] Online multiplayer support
- [ ] Sound effects and background music
- [ ] Custom player names and avatars
- [ ] Tournament bracket system
- [ ] Game statistics and analytics
- [ ] Mobile app version (React Native)

---

Built with ❤️ using React + TypeScript + Tailwind CSS"# tic-tac-toe" 
