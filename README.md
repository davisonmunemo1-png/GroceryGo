# GroceryGo - Smart Shopping List PWA

A simple, elegant, and offline-capable grocery list Progressive Web App (PWA) built with React. Perfect for managing your shopping lists on any device!

## 🌟 Features

### Core Features
- ✅ **Add/Remove Items**: Quickly add grocery items and remove them when done
- ✅ **Check Off Items**: Mark items as completed while shopping
- ✅ **Persistent Storage**: Your list is saved locally and persists between sessions
- ✅ **Offline Support**: Works without internet connection
- ✅ **Mobile-First Design**: Optimized for phone usage
- ✅ **PWA Installable**: Can be installed on any device like a native app

### User Experience
- 🎨 **Clean Interface**: Simple, distraction-free design
- 📱 **Touch-Friendly**: Large buttons and easy-to-tap interface
- 🌈 **Visual Feedback**: Clear visual states for completed items
- 📊 **Progress Tracking**: See how many items you've completed
- 🗑️ **Bulk Actions**: Clear all completed items at once

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd grocery-list-app
   ```

2. Install dependencies:
   ```bash
   pnpm install
   # or
   npm install
   ```

3. Start the development server:
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production
```bash
pnpm run build
# or
npm run build
```

## 📱 Installing as PWA

### On Mobile (iOS/Android)
1. Open the app in your mobile browser
2. Look for "Add to Home Screen" prompt or menu option
3. Tap "Add" to install the app
4. The app will appear on your home screen like a native app

### On Desktop
1. Open the app in Chrome, Edge, or other PWA-compatible browser
2. Look for the install icon in the address bar
3. Click to install the app
4. The app will be available in your applications menu

## 🛠️ Technology Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Lucide React
- **Build Tool**: Vite
- **PWA**: Service Worker + Web App Manifest
- **Storage**: Browser LocalStorage (no backend required)

## 📁 Project Structure

```
grocery-list-app/
├── public/
│   ├── manifest.json      # PWA manifest
│   ├── sw.js             # Service worker
│   ├── icon-192.png      # App icon (192x192)
│   └── icon-512.png      # App icon (512x512)
├── src/
│   ├── components/ui/    # shadcn/ui components
│   ├── App.jsx          # Main app component
│   ├── App.css          # Styles
│   ├── main.jsx         # Entry point
│   └── pwa.js           # PWA registration
└── README.md
```

## 🔧 Customization

### Adding New Features
The app is designed to be easily extensible. Some ideas for future enhancements:

1. **Categories**: Auto-categorize items by grocery store sections
2. **Quantities**: Add quantity tracking for each item
3. **Multiple Lists**: Support for different shopping lists
4. **Sharing**: Share lists with family members
5. **Voice Input**: Add items using voice commands

### Styling
The app uses Tailwind CSS for styling. You can customize:
- Colors in `src/App.css` (CSS variables)
- Component styles in `src/App.jsx`
- Global styles in `src/index.css`

## 🌐 Browser Support

- ✅ Chrome (Android & Desktop)
- ✅ Safari (iOS & macOS)
- ✅ Firefox (Android & Desktop)
- ✅ Edge (Desktop)
- ✅ Samsung Internet

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💡 Tips for Your Wife

1. **Adding Items**: Type in the text box and press Enter or tap the + button
2. **Shopping**: Tap the circle next to each item to check it off as you shop
3. **Cleaning Up**: Use "Clear completed items" to remove checked items
4. **Installing**: Add to home screen for quick access like a regular app
5. **Offline**: Works even without internet in the store!

---

Made with ❤️ for smart shopping
