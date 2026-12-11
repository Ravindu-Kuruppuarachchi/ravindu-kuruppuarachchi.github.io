---
title: "Micromouse - Maze Solving Robot"
group: "robotics"
date: "2025-09"
when: "Sep 2025"
summary: "A maze-solving robot on a circuit board I designed, with six infrared sensors to detect walls. It finds the shortest path with flood fill."
tech: ["STM32F405", "C", "Altium", "SolidWorks"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/Micromouse"}]
find: "maze pcb stm32 flood fill"
fit: "contain"
image: "../../assets/mouse_pcb1.png"
alt: "3D render of the Micromouse circuit board, shaped like the robot body"
---
## Two boards

- **First board:** a smaller STM32 with time-of-flight distance sensors, used to get the motors, sensors and maze code working.
- **Main board:** an STM32F405 with six infrared sensors placed around the robot to detect walls.

I designed both in Altium.

## Finding the way

The robot starts without a map. As it finds walls it records them and runs flood fill: every cell gets a number for its distance from the centre, and the robot always heads for a lower number. Each new wall updates the numbers, until the shortest route is clear.

The code is written in C with STM32CubeIDE. The public repository holds the firmware for the first board and the manufacturing files for both.
