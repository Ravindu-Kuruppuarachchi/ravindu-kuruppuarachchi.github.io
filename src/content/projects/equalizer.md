---
title: "Five Band Audio Equalizer"
group: "electronics"
date: "2024-11"
when: "Nov 2024"
summary: "A fully analogue equalizer covering 20 Hz to 20 kHz, with fourth-order filters and an LED level display for each band."
tech: ["Altium", "Proteus", "LTspice", "SolidWorks"]
links: [{"label": "Design files", "url": "https://github.com/Ravindu-Kuruppuarachchi/Five-Band-Audio-Equalizer"}]
find: "audio analog filter sound music pcb"
fit: "cover"
role: "Team of four. I laid out the equalizer circuit board, built the prototype and checked signal integrity."
---
## The design

Each band has its own fourth-order Butterworth band-pass filter in a multiple-feedback layout, followed by an op-amp gain stage with a knob on the front panel.

| Band | Range |
|---|---|
| Bass | 20 Hz to 300 Hz |
| Lower midrange | 300 Hz to 1 kHz |
| Midrange | 1 kHz to 4 kHz |
| Upper midrange | 4 kHz to 10 kHz |
| Treble | 10 kHz to 20 kHz |

## The hardware

TL072 op-amps handle the audio, and LM3914 drivers light an LED bar for each band. A regulated ±15 V supply powers the boards. Sound goes in and out through 3.5 mm sockets.

The filters were simulated in LTspice and Proteus before the boards were laid out in Altium. The enclosure was designed in SolidWorks.
