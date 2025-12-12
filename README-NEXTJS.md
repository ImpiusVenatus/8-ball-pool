# 8-Ball Pool Game - Next.js Version

This is the Next.js version of the Classic 8-Ball Pool Game. All functionality has been preserved from the original HTML/CSS/JavaScript version.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── components/         # React components
│   │   └── GameLoader.js  # Client component that loads game scripts
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── public/                # Static assets
│   ├── assets/            # Game assets (sprites, sounds)
│   └── lib/               # Game scripts
│       └── script/        # All game JavaScript files
├── package.json           # Dependencies
└── next.config.js         # Next.js configuration
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Migration Notes

- All game scripts have been moved to `public/lib/script/` to be loaded as static scripts
- Assets (sprites and sounds) are in `public/assets/`
- Asset paths have been updated to use Next.js public folder paths (e.g., `/assets/sprites/...`)
- Script loading is handled by the `GameLoader` component using React's `useEffect` hook
- All original functionality is preserved - this is a structural upgrade, not a feature change

## Game Controls

- **W**: Increase shot power
- **S**: Decrease shot power
- **Esc**: Return to main menu
- **Mouse**: Aim and click to shoot

## Resources

Music: Bossa Antigua by Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 3.0 License

