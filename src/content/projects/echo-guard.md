---
title: "Echo-Guard - Industrial Noise Monitoring System"
group: "electronics"
date: "2025-06"
when: "Jun 2025"
summary: "Prototype noise sensors for places such as building sites and factories, with readings plotted on a live map."
tech: ["ESP32", "ESP8266", "Raspberry Pi", "Python", "MQTT", "React"]
links: [{"label": "Web interface and server", "url": "https://github.com/Ravindu-Kuruppuarachchi/Echo-Guard"}, {"label": "Sensor firmware", "url": "https://github.com/Ravindu-Kuruppuarachchi/Echo-Guard---Microcontroller"}]
find: "sound noise sensor iot"
fit: "cover"
image: "../../assets/echo.jpg"
alt: "The sensor unit on a pole outdoors: a pink box topped with a foam-covered microphone"
role: "Team project."
---
## How it works

1. A microphone unit measures sound and sends readings over Wi-Fi.
2. A Raspberry Pi collects them through an MQTT broker and passes them on over a WebSocket.
3. A React page shows each sensor on a map, coloured by loudness, and estimates the noise level between sensors.

## The sensor

An early prototype used an ESP8266 and a MAX4466 microphone, sampling at 8 kHz and streaming raw audio to the Raspberry Pi. The Pi worked out the sound level, saved the recording and kept a daily log. The later version uses an ESP32 that sends its readings over MQTT.

## What it is for

It is a prototype for places such as building sites, wind farms and factories, where noise has to be measured continuously to show that it stays within limits.
