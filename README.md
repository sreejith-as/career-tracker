# Career Track Project

A modern React application for career management and tracking, built with Vite, TailwindCSS, and React.

## Features

- **Authentication System** - User login and registration
- **Dashboard** - Overview of career progress
- **Resume Management** - Track and manage resumes
- **Analytics** - Career progress analytics
- **Notifications** - Real-time notification system
- **Settings** - User preferences and account management

## Technologies Used

- **Frontend**: React 18, Vite
- **Styling**: TailwindCSS
- **Build Tool**: Vite
- **Linting**: ESLint
- **Package Manager**: npm

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   └── NotificationList.jsx # Notification display component
├── contexts/           # React Context providers
│   ├── AuthContext.jsx # Authentication state management
│   └── NotificationContext.jsx # Notification state management
├── pages/              # Application pages
│   ├── AnalyticsPage.jsx
│   ├── BoardPage.jsx
│   ├── DashboardPage.jsx
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ResumesPage.jsx
│   └── SettingsPage.jsx
├── App.jsx             # Main application component
├── index.css           # Global styles
└── main.jsx            # Application entry point
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development

The application uses Vite for fast development with hot module replacement. TailwindCSS is configured for styling, and ESLint is set up for code quality.

## License

This project is open source and available under the [MIT License](LICENSE).
