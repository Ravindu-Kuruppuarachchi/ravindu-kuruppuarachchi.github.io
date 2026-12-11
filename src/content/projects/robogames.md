---
title: "IESL RoboGames"
group: "robotics"
date: "2025-04"
when: "Apr 2025"
summary: "Finalist. A simulated rescue robot for a hazardous maze, then a real Kobuki robot that sorted coloured boxes by camera."
tech: ["Webots", "C", "Python", "OpenCV", "Kinect", "Raspberry Pi"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/IESL_RoboGames"}]
find: "kobuki competition webots rescue maze"
fit: "cover"
image: "../../assets/robogames.jpg"
alt: "The Kobuki robot with cardboard guides approaching a blue cube"
---
## Semi-final: rescue in a simulated maze

The robot had to find three survivors, shown as green squares, in a 5 m maze in Webots and then return to the entrance. Fire pits with three danger levels caused damage along the way.

My controller, written in C, maps the maze as it explores. It uses a weighted flood fill in which dangerous cells cost far more than safe ones, so the robot takes a longer route to stay out of the fire. Turns cost a little extra, which favours straight runs.

## Final: sorting boxes with a real robot

The final used a Kobuki robot controlled from a Raspberry Pi. It had to push coloured cubes onto matching squares in a set order, without stopping inside a square.

A Kinect camera finds the cubes by colour and shape with OpenCV, and its depth image shows how far away they are. I tested the behaviour in Webots before running it on the robot.
