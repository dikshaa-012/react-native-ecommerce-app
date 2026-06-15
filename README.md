# 🛍️ React Native E-Commerce App

A modern e-commerce mobile application built with **React Native**, **Expo**, **TypeScript**, and **Redux Toolkit**.

The app fetches products from the Fake Store API and allows users to browse products, sort results, filter categories, manage a shopping bag, and persist cart data across app restarts.

---

## ✨ Features

### Products
- Fetch products from Fake Store API
- Responsive product grid layout
- Product image, title, description, and price display

### Sorting
- Price: Low → High
- Price: High → Low
- Rating: High → Low

### Filtering
- Filter products by category
- Clear applied filters
- Dynamic result count

### Shopping Bag
- Add products to bag
- Remove products from bag
- Increase quantity
- Decrease quantity
- Automatic total calculation

### Persistence
- Cart data persists after app restart
- Implemented using Redux Persist + AsyncStorage

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|--------|
| React Native | Mobile UI |
| Expo | Development & Build System |
| TypeScript | Type Safety |
| Redux Toolkit | State Management |
| Redux Persist | State Persistence |
| AsyncStorage | Local Storage |
| Expo Router | Navigation |
| Fake Store API | Product Data |

---

## 🌐 API

Products are fetched from:

https://fakestoreapi.com/products

---

## 📂 Project Structure

```text
src
├── app
│   ├── index.tsx
│   ├── bag.tsx
│   └── _layout.tsx
│
├── components
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   ├── BottomActions.tsx
│   ├── SortModal.tsx
│   └── FilterModal.tsx
│
├── redux
│   ├── store.ts
│   └── bagSlice.ts
│
├── screens
│   ├── ProductsScreen.tsx
│   └── BagScreen.tsx
│
├── services
│   └── api.ts
│
└── types
    └── Product.ts
```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/dikshaa-012/react-native-ecommerce-app.git
```

Move into the project:

```bash
cd react-native-ecommerce-app
```

Install dependencies:

```bash
npm install
```

Start Expo:

```bash
npx expo start
```

Run Android:

```bash
npx expo run:android
```

---

## 📦 Build APK

Generate an Android APK using EAS:

```bash
eas build --platform android --profile preview
```

---

## 🎯 Assignment Requirements Covered

- ✅ React Native
- ✅ Redux Toolkit
- ✅ Functional Components
- ✅ React Hooks
- ✅ Product Fetching
- ✅ Product Listing
- ✅ Sorting
- ✅ Filtering
- ✅ Shopping Bag
- ✅ Quantity Management
- ✅ Cart Persistence
- ✅ Mobile Responsive UI

---

## 📱 Screens

### Products Screen
- Product grid layout
- Sort products
- Filter by category
- Add products to shopping bag

### Bag Screen
- View added products
- Increase/decrease quantity
- Remove products
- View total items and grand total
- Persistent cart state

---

## 👩‍💻 Author

**Diksha Malik**

GitHub: https://github.com/dikshaa-012
