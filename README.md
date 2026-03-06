# 🚀 Dashboard Gantangan Wijaya

Dashboard Gantangan Wijaya - Aplikasi frontend powered by **React 19**, **Vite**, **Mantine UI 8**, dan library modern seperti **React Hook Form**, **Zustand**, **TanStack Query**, dan lainnya.

---

## 📦 Tech Stack

| Category        | Technologies                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Core            | [React 19](https://reactjs.org/), [Vite](https://vitejs.dev/)                                                      |
| Styling         | [Mantine](https://mantine.dev/), [@mantine/emotion](https://mantine.dev/emotion)                                   |
| State Mgmt      | [Zustand](https://zustand-demo.pmnd.rs/), [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/) |
| API Handling    | [Axios](https://axios-http.com/), [TanStack React Query](https://tanstack.com/query)                               |
| Routing         | [React Router v7](https://reactrouter.com/)                                                                        |
| Date Handling   | [Day.js](https://day.js.org/)                                                                                      |
| Icons           | [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)                     |
| Form Validation | [Zod](https://zod.dev/), [@hookform/resolvers](https://react-hook-form.com/get-started#SchemaValidation)           |
| Notifications   | [@mantine/notifications](https://mantine.dev/others/notifications/)                                                |
| Linting         | ESLint, TypeScript ESLint, Import Plugin, React Hooks Plugin                                                       |

---

## ▶️ Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd dashboard-gantangan
```

### 2. Install dependencies

```bash
yarn
# or
npm install
```

### 3. Start the development server

```bash
yarn dev
# or
npm run dev
```

### 4. Build for production

```bash
yarn build
# or
npm run build
```

### 5. Preview the production build

```bash
yarn preview
# or
npm run preview
```

---

## 🐳 Docker

### Persiapan

- **Development:** salin `.env.example` ke `.env.dev` dan sesuaikan nilainya (termasuk `APP_PORT`)
- **Production:** salin `.env.example` ke `.env` dan sesuaikan nilainya (termasuk `APP_PORT`)

> **Catatan:** Variabel `VITE_*` di-bake saat build time. Gunakan flag `--env-file` agar Docker Compose membaca file env yang benar untuk interpolasi build args.

### Development

```bash
docker compose --env-file .env.dev -f docker-compose.dev.yml up --build
```

App berjalan di port yang diset via `APP_PORT` di `.env.dev` (default: `5173`).

### Production

```bash
docker compose --env-file .env up --build -d
```

App berjalan di port yang diset via `APP_PORT` di `.env` (default: `3002`).

---

## 🗂️ Project Folder Structure

```
src/
│
├── assets/                # Static files (images, icons, etc.)
├── components/            # Reusable UI components (layout, molecules, pages)
├── enum/                  # Enum constants and route/action definitions
├── features/              # Modular feature-based structure
│   ├── authentication/    # Authentication feature
│   └── master-data/role/  # Role management feature
│       ├── components/    # Local components specific to role
│       ├── hooks/         # Hooks for fetching/mutating role data
│       └── type.ts        # Type definitions related to role
├── hooks/                 # Global hooks used across features
├── libs/                  # External libraries abstraction (axios, dayjs, query)
├── routes/                # Application routing configuration
├── store/                 # Zustand stores (global state management)
├── styles/                # Global CSS and Mantine theme configuration
├── utils/                 # Utility functions
├── App.tsx                # Main application component
└── main.tsx               # React app bootstrap file
```
