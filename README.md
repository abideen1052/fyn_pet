# 🐾 PetShop — React Native App

A simple Pet Shop mobile application that allows users to upload pet details, fetch random pet images, and manage a shopping cart.

---

## Platform

- React Native CLI
- Android & iOS

---

## Features

- Upload pet image from Camera or Gallery
- Fetch random pet image
- Add pet details with form validation
- Submit pet details to mock API
- Pet listing with card UI
- Cart management — add, remove, view total

---

## Tech Stack

| Library                         | Purpose                      |
| ------------------------------- | ---------------------------- |
| `React Native CLI`              | Mobile framework             |
| `TypeScript`                    | Type safety                  |
| `@react-navigation/bottom-tabs` | Tab navigation               |
| `zustand`                       | Global cart state management |
| `yup`                           | Form validation              |
| `react-native-image-picker`     | Camera and gallery access    |

---

## APIs Used

| API                                       | Method | Purpose                |
| ----------------------------------------- | ------ | ---------------------- |
| `https://reqres.in/api/users`             | POST   | Submit pet details     |
| `https://dog.ceo/api/breeds/image/random` | GET    | Fetch random pet image |

---

## Project Structure

```
src/
├── api/
│   ├── apiManager.ts    — core fetch function
│   └── endpoints.ts     — all API URLs
├── components/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── PetCard.tsx
│   └── Toast.tsx
├── screens/
│   ├── AddPetScreen.tsx
│   ├── PetListScreen.tsx
│   └── CartScreen.tsx
├── store/
│   └── cartStore.ts     — Zustand cart store
├── theme/
│   └── colors.ts
├── types/
│   └── index.ts
└── utilities/
    └── validations.ts   — Yup schemas
```

---

## Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd PetShop

# 2. Install dependencies
npm install

# 3. iOS only
cd ios && pod install && cd ..

# 4. Run
npx react-native run-android
npx react-native run-ios
```

---

## Architecture

- **apiManager** — centralised fetch function that handles GET and POST with proper headers. Easy to extend with auth tokens in future.
- **Zustand** — global cart state shared across PetListScreen and CartScreen without prop drilling.
- **Yup** — validation schema kept in `utilities/validations.ts` separate from screen logic for reusability.
- **Reusable components** — Button, Input, PetCard, Toast are generic and used across screens.
