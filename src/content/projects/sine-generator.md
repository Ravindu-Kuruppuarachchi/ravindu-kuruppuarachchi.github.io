---
title: "Wide-Range Low-Distortion Sine-Wave Generator"
group: "electronics"
date: "2025-08"
when: "Aug 2025"
summary: "A lab signal source tunable from 18.5 Hz to 19.6 kHz, pairing a Wien-bridge oscillator with a class-AB amplifier."
tech: ["Analogue design", "Wien bridge", "Class AB", "Proteus", "Multisim"]
links: [{"label": "Design files", "url": "https://github.com/Ravindu-Kuruppuarachchi/Sine_Wave_Generator"}]
find: "oscillator signal analog amplifier"
fit: "cover"
role: "Team of four."
---
## Two stages

1. **Wien-bridge oscillator.** It produces the sine wave. One knob turns two matched resistors together, which changes the frequency while keeping the circuit balanced.
2. **Class-AB amplifier.** A pair of power transistors (TIP31 and TIP32) supplies enough current to drive loads from 1 kΩ down to 8 Ω, such as a small speaker.

## Measured against the goal

| | Goal | Result |
|---|---|---|
| Frequency range | 20 Hz to 20 kHz | 18.5 Hz to 19.58 kHz |
| Output | 1 to 5 V peak to peak | 0.87 to 5.06 V |
| Distortion | 1% or less | 0.41% at 1.25 kHz, 0.59% at 125 Hz |

The top of the range falls slightly short of 20 kHz because of component tolerances.

The oscillator was simulated in Proteus and the amplifier in Multisim, then the circuit was built and checked with an oscilloscope.
