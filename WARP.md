# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Building and Running
- **Start development server**: `npm run dev`
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`
- **Lint code**: `npm run lint`

### Package Management
- **Install dependencies**: `npm install`
- **Add new dependency**: `npm install <package-name>`
- **Add dev dependency**: `npm install -D <package-name>`

## Project Architecture

This is a React-based Minesweeper game built with Vite, featuring a clean component architecture and custom game logic.

### Core Architecture Pattern

The application follows a **custom hook + utility functions pattern** for game state management:

- **`useGameState` hook** (`src/hooks/useGameState.js`): Central game state management including board state, timer, game status, and all game actions
- **`gameUtils.js`** (`src/utils/gameUtils.js`): Pure functions for game logic (board creation, cell revelation, mine placement, win/loss detection)
- **Component hierarchy**: App → GameHeader + Board → Cell

### Key State Management Concepts

1. **Game State**: Managed by `useGameState` hook with states: `PLAYING`, `WON`, `LOST`
2. **Cell States**: Each cell can be `HIDDEN`, `REVEALED`, or `FLAGGED`
3. **Board Structure**: 2D array where each cell contains: `{isMine, neighborCount, state}`
4. **Timer Logic**: Starts on first click, stops when game ends

### Component Responsibilities

- **App.jsx**: Root component, imports game state and renders header/board
- **GameHeader**: Displays mine count, restart button with emoji status, and timer
- **Board**: Renders grid of cells, passes click handlers down
- **Cell**: Individual cell with click/right-click handlers, displays mines (💣), flags (🚩), or numbers

### Game Logic Flow

1. **Board Creation** (`createBoard`): Places mines randomly, calculates neighbor counts
2. **Cell Revelation** (`revealCell`): Implements flood-fill for empty cells
3. **Flag Toggle** (`toggleFlag`): Switches between hidden/flagged states
4. **Win Detection** (`isGameWon`): Checks if all non-mine cells are revealed

## Code Style and Patterns

### Component Patterns
- Functional components with hooks
- Props destructuring in function parameters
- Event handler naming: `handleCellClick`, `handleCellRightClick`
- CSS classes follow BEM-like naming: `cell`, `cell revealed`, `cell mine`

### State Management Patterns
- Custom hooks for complex state logic
- `useCallback` for event handlers to prevent unnecessary re-renders
- Immutable state updates using spread operators and `.map()`

### File Organization
- Components in `src/components/` with corresponding `.css` files
- Custom hooks in `src/hooks/`
- Utility functions in `src/utils/`
- Constants exported from utils (e.g., `CELL_STATES`, `GAME_STATUS`)

## Technical Configuration

- **Build Tool**: Vite with React plugin
- **Linting**: ESLint with React hooks and React refresh plugins
- **Styling**: CSS modules with component-scoped stylesheets
- **Development**: Hot module replacement via Vite
- **React Version**: 19.1.1 with StrictMode enabled

## Game Configuration

- **Default Board**: 9x9 grid with 10 mines (configurable in App.jsx)
- **Interactions**: Left-click reveals, right-click flags/unflags
- **Timer**: Starts on first cell interaction, displays in seconds
- **Mine Counter**: Shows remaining mines (total mines minus flags placed)

## Common Development Tasks

### Adding New Game Features
- Game logic should be added to `gameUtils.js` as pure functions
- State management should be handled in `useGameState` hook
- UI changes should be made to relevant components in `src/components/`

### Modifying Game Rules
- Board dimensions and mine count are configured in App.jsx (`useGameState(9, 9, 10)`)
- Game constants are defined in `gameUtils.js` (`CELL_STATES`, `GAME_STATUS`)
- Win/loss conditions are in `isGameWon` function

### Styling Changes
- Each component has its own CSS file in the same directory
- Cell appearance is controlled by CSS classes in `Cell.css`
- Number colors for mine counts are defined with `.number-1`, `.number-2`, etc. classes