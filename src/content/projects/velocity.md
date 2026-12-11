---
title: "VeloCity - Bike Renting System"
group: "software"
date: "2025-05"
when: "May 2025"
summary: "Scan a code, unlock a bike and ride. A mobile app, smart locks and a solar-roofed station."
tech: ["ESP32", "RFID", "Firebase", "Altium", "SolidWorks", "React Native"]
links: [{"label": "Team repositories", "url": "https://github.com/Velocity-2025"}]
find: "rental embedded firmware bicycle bike iot lock app mobile"
fit: "cover"
image: "../../assets/velo.jpg"
alt: "3D model of the bike station: a row of bike stands under a solar roof"
role: "Team project. I mainly worked on the embedded side: the circuit board and firmware for the ESP32 locks, and the station enclosure."
---
## How a ride works

1. Scan the code on a bike with the mobile app.
2. The app updates a Firebase database, and the lock on the stand opens.
3. Ride. The app times and records the trip.
4. Put the bike back in a stand. The lock reads the bike’s tag, closes, and marks it as returned.

## The lock

Each lock is an ESP32 that checks the database every second. A servo moves the latch, an RFID reader identifies which bike has come back, and two lights show whether the stand is open or locked. I designed the circuit board in Altium and wrote the firmware.

## The app

The app is built with React Native and Expo. It shows stations with the bikes available, and handles sign-in, subscriptions and ride history. Administrators can manage stations, bikes and locks.
