# Recipe Book App — React Native (Expo)

A multi-screen recipe book app built with React Native and Expo, using the recipe data and illustrations supplied for VirtualWorks Task 2.

## Features
- Recipe home/list screen with search and category filters
- Recipe detail screen with ingredients, cooking steps, time and servings
- Favourites screen with add/remove favourite actions
- Bottom navigation between Home and Favourites
- Local recipe illustrations included in `assets/images/`
- Gulab Jamun deliberately loads the supplied invalid image URL and shows a fallback when it fails
- Long recipe title is supported with wrapping in list and detail views
- Responsive two/three-column recipe grid based on screen width
- Centralized colours and text sizes in `src/theme.js`

## Stack
- React Native
- Expo SDK 54
- JavaScript

## Requirements
- Node.js LTS and npm
- Expo Go on a phone or an Android emulator

## Run
1. Clone or download this repository.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start Expo:

   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go, or start an Android emulator and press `a` in the terminal.

## Project structure
- `App.js` — screens, navigation, search, filters, favourites and recipe details
- `recipes.json` — supplied recipe data
- `assets/images/` — supplied local dish illustrations
- `src/theme.js` — shared colours, font sizes, spacing and radii

## Screenshots
Capture genuine screenshots from your running app and add them under `screenshots/`:
- `screenshots/home.png`
- `screenshots/recipe-detail.png`
- `screenshots/favourites.png`

## Testing checklist
- Open several recipes and verify ingredients and method steps.
- Search for a recipe and try each category.
- Add and remove favourites, then switch tabs.
- Open Gulab Jamun and confirm the failed image displays the fallback.
- Check the long Rajma recipe title in both list and detail screens.
- Rotate the device and increase system font size to check readability.

No API keys, passwords or private credentials are needed.
