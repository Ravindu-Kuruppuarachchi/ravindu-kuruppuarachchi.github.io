---
title: "3D Aircraft Tracking with an Extended Kalman Filter"
group: "robotics"
date: "2026-11"
when: "Nov 2026"
summary: "An extended Kalman filter that recovers an aircraft’s position and velocity from radar, with 54–78% less position error than the raw measurements in simulation."
tech: ["MATLAB", "Extended Kalman filter", "State estimation"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/Three-Dimensional-Aircraft-Tracking-with-EKF"}]
find: "ekf kalman radar plane flight estimation"
fit: "contain"
image: "../../assets/ekf.png"
alt: "3D plot of a simulated flight path through a turn, with the filter estimate following the true track"
---
## The problem

A ground radar reports range, azimuth and elevation. Small angular errors become large position errors far away: half a degree at 30 km moves the aircraft by about 260 m.

## The filter

The state holds 3D position and velocity with a constant-velocity motion model. The measurement Jacobian is analytical, and covariance updates use the Joseph form to stay numerically stable. When the radar drops out, the filter keeps predicting until measurements return.

## Results

- Position error fell by **54–78%** against raw radar in simulation.
- Process noise was tuned with NIS and NEES consistency checks across a **1,200-run benchmark on 10 recorded flights**.
