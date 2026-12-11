---
title: "Jute Pest Identification"
group: "vision"
date: "2025-11"
when: "Nov 2025"
summary: "Four networks compared on 17 pest species from field photos. DenseNet201 did best at 96% accuracy; a small custom CNN reached 78%."
tech: ["TensorFlow", "Keras", "DenseNet201", "InceptionV3", "VGG19"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/Jute-Pest-Detection-using-Pre-Trained_Models"}]
find: "insect crops agriculture cnn classification"
fit: "cover"
role: "Team of four."
---
## The problem

Jute is a fibre crop, and different pests need different treatment. This project identifies 17 kinds of pest from field photos, so that a grower can act early.

## Four networks compared

Three networks pretrained on ImageNet were fine-tuned, and a small one was trained from scratch on 64 × 64 pixel images.

| Network | Accuracy | F1 score |
|---|---|---|
| DenseNet201 | 96% | 96% |
| InceptionV3 | 92% | 92% |
| VGG19 | 84% | 85% |
| Custom CNN | 78% | 77% |

Rotating, zooming and flipping the training images helped the networks cope with new photos.
