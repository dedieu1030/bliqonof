# Inventory App - Minimalist Offline-First Inventory Management

A modern, offline-first inventory management application built with React Native and Expo, designed for white-label deployment across organizations.

## 🚀 Features

### MVP (Week 1-2)
- **Articles Management**: Complete CRUD operations with SKU, categories, tags, pricing, and location tracking
- **Categories & Tags**: Hierarchical category system with free-form tags
- **Stock Movements**: Track in/out/adjustment/transfer movements with audit trail
- **Team Roles**: Admin, Manager, Operator roles with appropriate permissions
- **Barcode Scanning**: Quick article lookup and stock adjustments
- **Offline-First**: Full functionality without internet connection
- **Low Stock Alerts**: Visual indicators and filtering for items below threshold

### V1 (Week 3-4)
- **Import/Export**: CSV support for articles, categories, and stock data
- **Image Management**: Primary image + gallery per article
- **Audit Journal**: Complete activity log with user tracking
- **Reports**: Stock value, low stock, movement analytics with PDF/CSV export
- **Multi-Warehouse**: Support for multiple locations
- **White-Label Branding**: Custom logos, colors, app names per organization

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React Native + Expo (SDK 54+)
- **Navigation**: Expo Router + React Navigation
- **State Management**: Zustand + React Query
- **Styling**: TailwindCSS + NativeWind
- **Database**: SQLite (offline) + Supabase (sync)
- **UI Components**: Custom design system based on TelegramUI patterns
- **Icons**: Iconsax (adapted for React Native)

### Design System
- **Grid System**: 4pt grid for precise spacing
- **Typography**: Hierarchical system with optimized line-height and letter-spacing
- **Colors**: Neutral palette with customizable primary/secondary colors
- **Components**: Consistent, accessible, and performant

## 📱 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator or Android Emulator (for development)

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd inventory-app
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Run on device/simulator**:
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

### Project Structure

```
inventory-app/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Dashboard
│   │   ├── articles.tsx   # Articles list
│   │   ├── movements.tsx  # Movements history
│   │   ├── reports.tsx    # Analytics & reports
│   │   └── settings.tsx   # App settings
│   └── _layout.tsx        # Root layout
├── src/
│   ├── components/        # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── store/            # Zustand stores
│   ├── types/            # TypeScript type definitions
│   ├── constants/        # Design system constants
│   └── lib/              # Utility functions
├── assets/               # Images, icons, fonts
└── global.css           # Global TailwindCSS styles
```

## 🎨 Design System

### 4pt Grid System
All spacing follows a 4pt grid system for consistency:
- `4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px...`

### Typography Scale
- **Headlines**: 20-32pt with optimized line-height and letter-spacing
- **Body Text**: 14-16pt for optimal readability
- **Labels**: 12pt minimum for accessibility

### Color Palette
- **Neutral**: 50-900 scale for backgrounds, text, and borders
- **Primary**: Customizable brand color (default: blue)
- **Secondary**: Supporting brand color
- **Status**: Success (green), Warning (orange), Error (red)

## 🔧 Development

### Code Style
- TypeScript for type safety
- ESLint + Prettier for code formatting
- Consistent naming conventions
- Component-based architecture

### State Management
- **App State**: User, organization, theme, sync status
- **Inventory State**: Articles, categories, movements, search filters
- **Offline Sync**: Pending changes queue with conflict resolution

### Testing
```bash
npm test
```

### Linting
```bash
npm run lint
```

## 🚀 Deployment

### Build for Production
```bash
# Build for all platforms
npx expo export

# Build for specific platform
npx expo build:ios
npx expo build:android
```

### White-Label Configuration
Each organization can customize:
- App name and logo
- Primary and secondary colors
- Welcome message
- Feature flags (multi-warehouse, etc.)

## 📊 Features Roadmap

### Phase 1: Core MVP
- [x] Basic article management
- [x] Category system
- [x] Stock movements
- [x] Team roles
- [x] Offline functionality
- [x] Barcode scanning
- [x] Low stock alerts

### Phase 2: Enhanced Features
- [ ] CSV import/export
- [ ] Image management
- [ ] Audit journal
- [ ] Advanced reports
- [ ] Multi-warehouse support
- [ ] White-label branding

### Phase 3: Integrations
- [ ] Webhook support
- [ ] Third-party integrations (Shopify, WooCommerce)
- [ ] Label printing
- [ ] Advanced analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

---

Built with ❤️ using React Native, Expo, and modern web technologies.

