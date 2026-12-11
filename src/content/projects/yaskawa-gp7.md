---
title: "Yaskawa GP7 Industrial Robot Arm Simulation"
group: "robotics"
date: "2025-12"
when: "Dec 2025"
summary: "A pick-and-place simulation of an industrial arm in ROS 2 and Gazebo, with numerical inverse kinematics and a trapezoidal motion profile."
tech: ["ROS 2 Jazzy", "Gazebo Harmonic", "Python", "MATLAB", "Robotics Toolbox"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/YASKAWA-GP7-Robot-Arm-Implementation"}]
find: "manipulator manipulation gripper kinematics industrial arm"
fit: "cover"
image: "../../assets/gp7.jpg"
alt: "A blue six-axis robot arm beside a red box in the Gazebo simulator"
video: "/media/gp7.mp4"
featured: true
---
## What it does

A simulated Yaskawa GP7 with a Robotiq 2F-85 gripper picks up a 5 cm cube and places it on top of a larger box in Gazebo, keeping the cube upright. The gripper holds the cube by friction, as a real one would.

## How it moves

- **Robot model.** The arm’s geometry is described with Denavit–Hartenberg parameters taken from the GP7 manual.
- **Inverse kinematics.** The Robotics Toolbox turns each gripper pose into six joint angles with the Levenberg–Marquardt method. Each solution starts from the previous one.
- **Motion profile.** I wrote the trajectory generator. Each move follows a trapezoidal velocity profile: accelerate, cruise, slow down.

The same task was also simulated in MATLAB.
