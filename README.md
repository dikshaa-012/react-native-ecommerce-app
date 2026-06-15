# React Native E-Commerce App

A React Native e-commerce application built using Expo, Redux Toolkit and FakeStore API.

## Features

- Product listing from Fake Store API
- Product sorting
- Category filtering
- Shopping bag management
- Quantity controls
- Persistent cart using Redux Persist + AsyncStorage
- Responsive mobile UI
- Built with Expo and React Native

## Tech Stack

- React Native
- Expo
- TypeScript
- Redux Toolkit
- Redux Persist
- AsyncStorage
- Expo Router

## API

https://fakestoreapi.com/products

## Installation

Clone repository:

```bash
git clone <repo-url>
```

Install dependencies:

```bash
npm install
```

Run project:

```bash
npx expo start
```

Android:

```bash
npx expo run:android
```

## Build APK

```bash
eas build --platform android --profile preview
```

## Folder Structure

src/
├── app
├── components
├── redux
├── screens
├── services
├── types

## Author

Diksha Malik
