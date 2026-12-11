# FireGuard Dashboard

A dashboard for an Arduino-based firefighting robot with ability to control the hardware remotly.

## Stack

- React 18
- React Router DOM
- Tailwind CSS
- Supabase

## Run Dashboard on your local machine

```bash
git clone https://github.com/ahmedtarekwork/monqez-dashboard.git
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

```text
src/
  components/       # Shared layout and UI components
  context/          # Shared robot state
  data/             # Demo sensor and log data
  features/
    dashboard/      # Dashboard page and its feature components
    fire-logs/      # Fire incident history page
    sensors/        # Sensor monitoring page
    settings/       # Configuration page
  App.jsx           # Route definitions
  main.jsx          # App entry point
  index.css         # Tailwind directives + tiny global defaults
```

## Routes

- `/` — Dashboard
- `/logs` — Fire Logs
- `/sensors` — Sensors
- `/settings` — Settings
