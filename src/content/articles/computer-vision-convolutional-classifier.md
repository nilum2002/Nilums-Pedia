---
title: "The First Step into Computer Vision - The Convolutional Classifier"
summary: "If You are a beginner or a pro in Computer vision, the first thing you had learnt is the “Convolutional Classifier”."
tags:
  - Medium
updatedDate: 2026-01-18
mediumUrl: "https://medium.com/@sachithyanilum/the-first-step-into-computer-vision-the-convolutional-classifier-60a11c96db10"
references:
  - id: medium-original
    title: "Original article on Medium"
    url: "https://medium.com/@sachithyanilum/the-first-step-into-computer-vision-the-convolutional-classifier-60a11c96db10"
    kind: other
draft: false
---

If You are a beginner or a pro in Computer vision, the first thing you had learnt** **is the “**Convolutional Classifier**”.

![source : Convolution Neural Network for image classification — Research Computing and Data Workshop](https://cdn-images-1.medium.com/max/971/1*EryWIJGeydBhrQKHMxLqDw.png)
*source : Convolution Neural Network for image classification — Research Computing and Data Workshop*

In a Convolutional Neural Network (CNN), the convolutional classifier is the final part of the network that takes high-level features extracted by convolutional/pooling layers and turns them into a final classification prediction.

A convent used for image classification of two parts:

1. Convolutional Base.

2. Dense Head.

![parts of convents.](https://cdn-images-1.medium.com/max/705/1*RDEqi33Nx_WeA9b_dAM8Kg.png)
*parts of convents.*

The base is used to extract the **features** from an image. (It is formed primarily of layers performing the convolution operation, but often includes other kinds of layers as well)

The head is used to determine the class of the image.( It is formed primarily of dense layers but might include other layers like dropout.)

- What is a visual feature in a Image? — A feature could be a line, a color, a texture, a shape, a pattern — or some complicated combination.

The whole process is something like this:

![Base is extracting the features and Head is classify the images (determine the class of the image).](https://cdn-images-1.medium.com/max/706/1*crQKKRffnDRWSNhqFZrHoQ.png)
*Base is extracting the features and Head is classify the images (determine the class of the image).*

**Train the classifier**

The goal of training is the network to learn followings.

- Which features to extract from the image (Base).
- Which class goes with what features (head).

The modern approach is, these convents are rarely trained from scratch. **We reuse the base of a pretrained model**. Then we attach an untrained head to the pretrained base.

In other words: “we reuse the part of a network that has already learned to do *1. Extract features and* attach to it some fresh layers to learn *2. Classify*.”

![The head usually consists of only a few dense layers, very accurate classifiers can be created from relatively little data.](https://cdn-images-1.medium.com/max/491/1*nd-CJ3TgNfm-Fd7FvvwnZA.png)
*The head usually consists of only a few dense layers, very accurate classifiers can be created from relatively little data.*

Reusing a pretrained model is a technique known as **transfer learning**. It is so effective, that almost every image classifier these days will make use of it.

![CNN — Introduction to Convolution Neural Network — GeeksforGeeks](https://cdn-images-1.medium.com/max/894/1*QSKGwWWWv8-JE_H3aLl5UQ.png)
*CNN — Introduction to Convolution Neural Network — GeeksforGeeks*

When I learn this, it was little unclear to understand the structure of the classifier. The following explanation gives you a full understanding of the CNN structure (According to the above image of CNN).

## Input Layer — This contains our input image

## The Base model (The Feature extractor) — contains both of the convolutional and pooling layers (reduce the size of the features that are mapped).

## The Classifier Head — contains Flatten layer (Convert 2D feature maps → 1D vector), Dense layer (Hidden — Learn high-level patterns) and transform/Output layer (Convert to probability).

This is the first lesson to your computer vision journey. You can do this more Handson way in [Kaggle](https://www.kaggle.com/code/ryanholbrook/the-convolutional-classifier/tutorial)*.*

“As machines learn to see, we are reminded that vision is not just about light hitting pixels — it is about understanding, meaning, and imagination. The camera may capture the world, but computer vision is teaching us how to truly see it.” — Great journey in CV.

Sources: [Kaggle](https://www.kaggle.com/code/ryanholbrook/the-convolutional-classifier/tutorial)*, g*[eeksforgeeks](https://www.geeksforgeeks.org/machine-learning/introduction-convolution-neural-network/)*, *[Research Computing and Data Workshop](https://clemsonciti.github.io/rcde_workshops/python_deep_learning/07-Convolution-Neural-Network.html)
