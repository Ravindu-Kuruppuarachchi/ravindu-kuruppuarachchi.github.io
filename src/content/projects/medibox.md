---
title: "Smart Medibox using Wokwi and Node-RED"
group: "electronics"
date: "2025-05"
when: "May 2025"
summary: "A medicine box that reminds you when to take a dose, watches temperature and humidity, and shades light-sensitive medicine."
tech: ["ESP32", "C++", "PlatformIO", "Wokwi", "Node-RED", "MQTT"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/EN2853-Medibox"}]
find: "medicine reminder pill health iot"
fit: "contain"
image: "../../assets/medibox.png"
alt: "Simulated circuit with an ESP32, buttons, a display, a buzzer and a servo"
---
## Reminders

Two daily alarms can be set with the buttons and a small screen. When one is due, a light comes on, the buzzer plays and the screen says it is medicine time. The clock sets itself over the internet.

## Looking after the medicine

- **Temperature and humidity:** the box warns you when either leaves the safe range of 24 to 32 °C and 65 to 80% humidity.
- **Light:** a sensor measures brightness, and a servo moves a shade to protect medicine that is sensitive to light. The angle depends on both light and temperature.

## The dashboard

A Node-RED dashboard shows light and temperature readings as they arrive over MQTT. Sliders change the shade settings and how often the box takes readings.

The whole device was built and tested in the Wokwi simulator.
