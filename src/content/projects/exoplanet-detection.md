---
title: "NASA Space Apps Challenge 2025 - Exoplanet Detection"
group: "vision"
date: "2025-10"
when: "Oct 2025"
summary: "Models that separate real planets from false signals in NASA telescope data, with 95.6% accuracy on Kepler and 93.3% on three missions combined."
tech: ["scikit-learn", "XGBoost", "LightGBM", "TensorFlow", "Pandas", "FastAPI"]
links: [{"label": "Team repositories", "url": "https://github.com/StarShade-1-0"}, {"label": "Live demo", "url": "https://frontend-omega-azure-20.vercel.app"}, {"label": "Model code", "url": "https://github.com/Ravindu-Kuruppuarachchi/Exoplanet_Detection_using_Machine_Learning---SpaceApps-2025"}]
find: "space planet kepler tess starshade nasa astronomy"
fit: "cover"
role: "Team StarShade. I worked on model training and the API."
---
## The problem

When a planet passes in front of its star, the star dims slightly. Other things cause similar dips, so each signal has to be checked. These models use measurements such as the orbital period, the depth and length of the dip, and the star’s temperature and size to label a signal as a planet or a false alarm.

## The models

We compared tree-based models, a neural network and others, then combined the strongest ones by voting or stacking. Training data was balanced so that the rarer class was not ignored, and the test data was kept in its natural proportions.

| Data | Best combination | Accuracy | F1 score |
|---|---|---|---|
| Kepler | Voting | 95.6% | 96.5% |
| K2 | Stacking | 98.3% | 77.8% |
| TESS | Voting | 84.0% | 83.5% |
| All three combined | Stacking | 93.3% | 92.7% |

K2 shows why accuracy alone can mislead: one class is rare there, so the F1 score is the fairer measure. TESS was the hardest of the three.

## The website

The models run behind a FastAPI service, packaged with Docker. On the website you can enter one observation or upload a CSV file, and each prediction comes with a confidence score.
