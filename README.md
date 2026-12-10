# FireGuard Dashboard

A responsive React + Vite frontend prototype for an Arduino-powered autonomous firefighting robot.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## What's included

- Command-center dashboard with battery, water, ambient temperature, surface temperature and smoke cards.
- ESP32-CAM preview placeholder.
- Robot mission status and simulated location map.
- Autonomous/manual mode toggle.
- Emergency stop / resume interaction.
- Manual directional controls (enabled in manual mode).
- Water pump demo toggle.
- Sensor page covering all 11 listed sensor / safety components.
- Dismissible alerts and incident history.
- Settings fields for Arduino API and ESP32-CAM stream URL.
- Responsive desktop and mobile layouts.

## Important: demo vs real hardware

This is a frontend prototype. Sensor values, map, camera preview and robot state are sample/demo data. The buttons update the UI only; they do **not** control a physical robot.

Before connecting real hardware:
1. Define a stable Arduino communication API (HTTP, WebSocket, or MQTT through a backend/gateway).
2. Stream sensor telemetry to the frontend and validate units / calibration.
3. Connect the ESP32-CAM stream using the actual stream URL and handle browser CORS/network constraints.
4. Implement emergency stop as a hardware-level fail-safe circuit / controller behavior. Do not rely on a browser button as the only emergency stop.
5. Add authentication, authorization, connection-loss handling, command acknowledgements and event persistence on the backend.
6. Store incident records in a database with timestamps, sensor snapshots and incident status.

## Sensor list represented

- 3 × flame sensors (direction)
- MQ-2 smoke / gas
- DHT22 ambient temperature
- MLX90614 IR surface temperature
- Ultrasonic distance
- IR edge sensor
- ESP32-CAM
- Water tank level sensor
- INA219 battery monitor
- MPU6050 gyroscope / accelerometer
- Emergency stop button
