---
title: LLM Fine-Tuning Hub – Parameter-Efficient Optimization
summary: Reproducible training pipelines fine-tune Gemma 2, Gemma 3, and Llama 2 using less than 4 GB of GPU memory.
dates: March 2026
technologies: ["Python", "Hugging Face", "PEFT", "TRL", "BitsAndBytes", "Google Colab"]
repositoryUrl: https://github.com/nilum2002/Fine-Tune-LLMs-
draft: false
---

## Training approach

The pipelines combine supervised fine-tuning with LoRA or QLoRA. These methods train a small set of parameters while keeping the base model weights fixed. The pipelines support both 4-bit and 8-bit quantization.
