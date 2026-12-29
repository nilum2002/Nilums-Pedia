---
title: 2D LiDAR Person Detection with DR-SPAAM in ROS 2
summary: I implemented DR-SPAAM in ROS 2 so robotics researchers can reproduce and reuse a person detector that works with 2D LiDAR scans.
dates: July 2026
role: Open-source contributor
repositoryUrl: https://github.com/nilum2002/2D_lidar_person_detection
technologies:
  - ROS 2
  - DR-SPAAM
  - 2D LiDAR
  - Deep Learning
draft: false
---

## Implementation

I integrated DR-SPAAM, an existing deep learning model for detecting people in 2D LiDAR scans, into ROS 2. I shared the implementation as open source so other robotics researchers can reproduce the setup and adapt it to their own projects.

## Role in the tracking pipeline

This detector was part of the [person detection and tracking pipeline for resource-constrained autonomous mobile robots](/projects/2d_lidar-based_person_detection_and_tracking_pipeline/). The detector locates people in individual scans, while the tracking stage follows them over time.
