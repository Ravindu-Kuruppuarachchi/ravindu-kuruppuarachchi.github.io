---
title: "Autonomous Mobile Robot (AMR)"
group: "robotics"
date: "2025-07"
when: "Jul 2025"
summary: "An indoor robot for logistics and research that maps its surroundings with a LiDAR, plans a path and drives itself. Steered from a web page."
tech: ["C++", "React", "TypeScript", "RPLiDAR S2L", "Jetson", "MQTT", "Altium"]
links: [{"label": "Team repositories", "url": "https://github.com/AMR-Vanguard"}, {"label": "ICP algorithm", "url": "https://github.com/Ravindu-Kuruppuarachchi/AMR-ICP_Algorithm"}]
find: "amr slam lidar icp ekf mobile logistics warehouse"
fit: "cover"
image: "../../assets/amr.png"
alt: "The finished robot on a tiled floor: a low silver and black body with blue lights underneath"
role: "Team project. I built the web interface and an ICP scan-alignment library."
---
## What it does

The robot carries a 360° LiDAR and an inertial sensor. It aligns successive LiDAR scans with ICP, combines them with the inertial data in an extended Kalman filter, and builds an occupancy grid of the rooms around it. A* finds a route on that grid.

The SLAM and navigation code is written in C++ without a robotics framework.

## Controlling it

The web interface runs on the local network and talks to the robot over MQTT. You can start and stop mapping, watch the map appear, and click a point to send the robot there.

## Hardware

The team also designed the motor controller board in Altium, the firmware, the power system and the enclosure.
