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
featured: true
---
## The problem

A ground radar reports range, azimuth and elevation. Small angular errors become large position errors far away: half a degree at 30 km moves the aircraft by about 260 m.

## The filter

The state holds 3D position and velocity with a constant-velocity motion model. The measurement Jacobian is analytical, and covariance updates use the Joseph form to stay numerically stable. When the radar drops out, the filter keeps predicting until measurements return. It is written in plain MATLAB with no toolboxes.

## Results in simulation

| Scenario | Raw radar error | Filter error | Reduction |
|---|---|---|---|
| Straight flight | 575 m | 125 m | 78% |
| Turn and climb | 529 m | 191 m | 64% |
| Turn with a 20 s radar outage | 535 m | 246 m | 54% |

## Results on recorded flights

I also ran the filter **1,200 times on 10 recorded flight paths**, with simulated radar noise, to choose the process noise. The higher setting (q = 10) beat the lower one on 8 of the 10 flights.

No single setting suited every flight. On flights with sharp manoeuvres the constant-velocity model falls behind, and the filter can do worse than the raw radar. Averaged over all ten it was slightly worse: 368 m against 339 m. Adaptive process noise or several motion models would be the next step.
