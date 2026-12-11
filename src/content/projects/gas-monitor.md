---
title: "Smart Gas Monitoring System"
group: "electronics"
date: "2024-06"
when: "Jun 2024"
summary: "Tracks how much cooking gas is left at home and sounds an alarm if it leaks."
tech: ["Arduino", "Load cells", "MQ-5 gas sensor", "Altium", "SolidWorks"]
links: [{"label": "Design files", "url": "https://github.com/Ravindu-Kuruppuarachchi/Gas-level-and-leak-detector-"}]
find: "lpg leak alarm safety pcb"
fit: "cover"
role: "Team of four. I designed the circuit board, built the prototype and worked on the Arduino code."
---
## How much is left

The cylinder stands on two load cells. The Arduino subtracts the weight of the empty cylinder to work out the gas remaining, and recognises two cylinder sizes. It records each day’s use, averages the last seven days, and shows how many days of gas are left on a small LCD.

Daily records are kept in permanent memory, so they survive a power cut. A sudden change in weight tells it the cylinder has been swapped.

## Leaks

An MQ-5 gas sensor watches for leaking LPG and sets off a light and a buzzer when the level passes a threshold.

## Hardware

The circuit board was designed in Altium and the enclosure in SolidWorks.
