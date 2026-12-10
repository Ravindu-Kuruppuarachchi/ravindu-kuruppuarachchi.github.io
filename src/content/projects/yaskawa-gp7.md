---
title: "Yaskawa GP7 Industrial Robot Arm Simulation"
group: "robotics"
date: "2025-12"
when: "Dec 2025"
summary: "A pick-and-place simulation of an industrial arm, with the inverse kinematics and motion profiles written from scratch."
tech: ["ROS 2 Jazzy", "Gazebo Harmonic", "Python", "MATLAB", "Robotics Toolbox"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/YASKAWA-GP7-Robot-Arm-Implementation"}]
find: "manipulator manipulation gripper kinematics industrial arm"
fit: "cover"
image: "../../assets/gp7.jpg"
alt: "A blue six-axis robot arm beside a red box in the Gazebo simulator"
video: "/media/gp7.mp4"
---
## What it does

A simulated Yaskawa GP7 with a Robotiq 2F-85 gripper picks up an object and places it elsewhere in Gazebo.

## How it moves

- **Inverse kinematics.** A custom solver turns a gripper pose into joint angles.
- **Motion profile.** Each move follows a trapezoidal velocity profile: accelerate, cruise, slow down. The joints start and stop smoothly.

The same motion was also simulated in MATLAB.
