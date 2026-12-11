---
title: "Florist - Flower Recognition System"
group: "vision"
date: "2025-09"
when: "Sep 2025"
summary: "A convolutional network, trained from scratch, that tells five kinds of flower apart in photos."
tech: ["Python", "TensorFlow", "Keras", "OpenCV"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/Florist---CNN_Clasification"}]
find: "flower classification"
fit: "cover"
---
## The model

A network with four convolutional layers, built in Keras and trained from scratch. It sorts photos into five kinds: daisies, dandelions, roses, sunflowers and tulips. It learned from 3,540 images.

## Results

The best version reached **76% accuracy on 80 validation images**. Accuracy on the training images climbed to 99%, so the network was memorising its examples. Image augmentation or a pretrained network would be the next thing to try.
