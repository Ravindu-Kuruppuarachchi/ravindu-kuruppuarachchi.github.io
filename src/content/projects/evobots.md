---
title: "Task Specified Autonomous Robot"
group: "robotics"
date: "2024-11"
when: "Nov 2024"
summary: "A two-layer robot with a servo arm that reads barcodes, follows coloured lines, moves boxes and crosses rough ground."
tech: ["Arduino Mega", "C++", "Webots", "SolidWorks"]
links: [{"label": "Code and design summary", "url": "https://github.com/Ravindu-Kuruppuarachchi/EN2533-Robotic-Design-and-Competition"}]
find: "evobots line following barcode arduino competition"
fit: "cover"
role: "Team EvoBots, five people. I worked on the robot arm and the box-handling tasks."
---
## The challenge

One robot had to finish a course of eight tasks on its own:

- Read a barcode by driving over it, using the wheel encoders to correct for changes in speed.
- Cross a maze and move a box, with the barcode deciding the first move.
- Follow a red or blue line and choose the right branch at junctions.
- Follow dashed lines and wait for a gate before passing through.
- Measure boxes and put them in order of height.
- Find an “X” and drop a coin on it.

It also had to cross rough ground and detect a magnet.

## The robot

The chassis is 24 cm by 20 cm, with two layers and an arm driven by servos. An Arduino Mega reads a ten-sensor infrared array for line following, a TCS3200 colour sensor, and distance sensors for walls and box heights. A PID-style controller keeps it on the line.

## My part

I worked on the robot arm, arranging boxes by height, and placing a box in the chamber.
