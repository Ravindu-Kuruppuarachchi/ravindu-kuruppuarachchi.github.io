---
title: "Autonomous Mobile Robot (AMR)"
group: "robotics"
date: "2025-07"
when: "Jul 2025"
summary: "An indoor robot for logistics and research that maps its surroundings with a LiDAR, plans a path and drives itself. Steered from a web page."
tech: ["C++", "React", "TypeScript", "RPLiDAR S2L", "Jetson Nano", "MQTT", "Altium"]
links: [{"label": "Team repositories", "url": "https://github.com/AMR-Vanguard"}, {"label": "ICP algorithm", "url": "https://github.com/Ravindu-Kuruppuarachchi/AMR-ICP_Algorithm"}]
find: "amr slam lidar icp ekf mobile logistics warehouse"
fit: "cover"
image: "../../assets/amr.png"
alt: "The finished robot on a tiled floor: a low silver and black body with blue lights underneath"
role: "Team of ten. I built the web interface and an ICP scan-alignment implementation."
featured: true
---
## What it does

The robot carries a 360° LiDAR and an inertial sensor. It aligns successive LiDAR scans with ICP, combines them with the inertial data in an extended Kalman filter, and builds an occupancy grid of the rooms around it. A* finds a route on that grid.

The SLAM and navigation code is written in C++ without a robotics framework. Eigen handles the linear algebra and OpenCV the display.

## My part: the web interface

The interface is a React and TypeScript site served by the robot’s Jetson Nano, and it talks to the robot over MQTT. You can start and stop mapping, watch the map appear, and click a point to send the robot there.

## My part: scan alignment

My ICP implementation in C++ finds the rotation and translation between two 2D LiDAR scans. It looks up nearest neighbours with a KD-tree, rejects pairs that are too far apart, and repeats until the movement between steps is negligible.

## Hardware

- **Drive:** closed-loop stepper motors, with an ATmega32U4 motor controller board designed in Altium.
- **Sensing:** RPLiDAR S2L and a BNO055 inertial sensor.
- **Size:** designed for a 5 kg payload and a total mass of 25 kg.
- **Power:** a 22.2 V lithium-ion pack with its own battery management system.

Ten of us built it for the Electronic Design Realization module at the University of Moratuwa.
