---
title: "Zero-Shot Composed Image Retrieval (CIR)"
group: "vision"
date: "2025-10"
when: "Oct 2025"
summary: "Pick a shirt, type “make it sleeveless”, and get matching products. A zero-shot retrieval model with a working shop front, StyleNStay."
tech: ["PyTorch", "BLIP", "CLIP", "TransAgg", "FashionIQ", "Flask"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/Zero-shot-CIR-EN3160-project"}]
find: "clothes search photo cir stylenstay fashion retrieval multimodal zero-shot shirt"
fit: "cover"
image: "../../assets/cir4.png"
alt: "The StyleNStay shop page showing a row of shirts returned by a search"
featured: true
---
## The task

Composed image retrieval takes a reference image and a sentence describing a change, and finds the image that matches both.

## The model

TransAgg with a BLIP backbone, trained on the 32,000 triplets of Laion-CIR-Combined. Those triplets were generated automatically from image captions. The model never trains on FashionIQ, the human-labelled fashion benchmark used to evaluate it, which is what makes it zero-shot. I also ran versions with a CLIP ViT-B/32 backbone for comparison.

The method comes from the paper “Zero-shot Composed Text-Image Retrieval” by Liu and co-authors, and the project builds on their code.

## The demo

StyleNStay is a Flask web shop built around the model. Choose “Find similar” on any product, describe what you want changed, and the results update.
