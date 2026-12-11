---
title: "Parameter-Efficient Fine-Tuning of Vision-Language and Language Models"
group: "vision"
date: "2026-11"
when: "Nov 2026"
summary: "Does DoRA’s learning pattern carry over to vision-language models? And how far can LoRA push a 0.5B model at calling tools? Task success went from 46% to 88%."
tech: ["PyTorch", "Hugging Face", "PEFT", "SmolVLM", "Qwen2.5"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/parameter-efficient-finetuning"}]
image: "../../assets/peft.png"
alt: "Bar chart: tasks completed rose from 46% before fine-tuning to 88% after"
find: "llm vlm lora dora peft finetuning agent tool calling language model"
fit: "cover"
role: "Joint project with Rivindu Kumarage. I built the tool-calling part."
featured: true
---
## DoRA on a vision-language model

DoRA’s authors report that it changes weight magnitude and direction in the same pattern as full fine-tuning. This study fine-tuned SmolVLM-256M on DocVQA three ways and tracked both changes in every layer.

| Method | ANLS | Gain over zero-shot |
|---|---|---|
| Zero-shot | 52.2 | |
| LoRA | 56.7 | +4.6 |
| DoRA | 57.5 | +5.3 |
| Full fine-tuning | 57.1 | +4.9 |

DoRA scored highest, but its lead over LoRA is within noise. Its learning pattern looked like LoRA’s, so that part of the claim did not transfer.

Training only the vision encoder gave no gain. Training only the language model gave +3.2, though that is within noise too.

## Tool calling with a 0.5B model

The model works in a loop with five tools: a calculator, a unit converter, and look-ups for weather, stock prices and a calendar. I fine-tuned Qwen2.5-0.5B with LoRA on 710 generated requests and tested it on 100 new ones, worded differently.

| | Base model | Better prompt | LoRA |
|---|---|---|---|
| Right tool and arguments | 35% | 48% | **90%** |
| Makes no call when none is needed | 90% | 35% | **100%** |
| Task completed | 46% | 52% | **88%** |
| Two-step tasks completed | 0% | 0% | **100%** |

A better prompt alone was not enough: the model then called tools it did not need. Training took about five minutes, and the trained weights amount to 1.75% of the model’s parameters.

Both studies run on a free Google Colab GPU.
