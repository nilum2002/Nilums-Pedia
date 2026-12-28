---
title: A Real-Time 2D LiDAR-Based Person Detection and Tracking Pipeline for Resource-Constrained Autonomous Mobile Robots in Indoor Environments
summary: We split the work between a Raspberry Pi 4 on the robot and a networked GPU server to detect and track people indoors using 2D LiDAR.
dates: July–September 2026
role: Undergraduate contributor
repositoryUrl: https://github.com/nilum2002/proactive-social-nav
technologies:
  - ROS 2
  - Mobile Robots
  - Person Tracking
  - DR-SPAAM
references:
  - id: research-web
    title: ROS documentation
    url: https://docs.ros.org/
    kind: documentation
draft: false
---

## Motivation

How could a mobile robot use 2D LiDAR to tell where people are and anticipate where they might move next?

Tracking people over time could help the robot predict their paths. Its local planner could then use those predictions to choose the robot’s next move.

## Onboard testing

I chose **DR-SPAAM**, a deep learning model that detects people in 2D LiDAR scans. I expected it to be lightweight enough to run directly on the robot, so I tested it on two devices.

- **Raspberry Pi:** The frame rate dropped significantly when I ran the model without GPU acceleration or changes to the runtime.
- **Jetson Nano:** The device experienced a hardware failure during testing.

## System architecture

To reduce the processing load on the robot, we divided the pipeline between two machines.

- **Robot client (Raspberry Pi 4)** handles onboard perception.
- **Networked GPU server** runs the person detection and tracking pipeline.

## Video demo

<iframe
  src="https://www.youtube-nocookie.com/embed/41ILoJbbnBY"
  title="2D LiDAR person detection and tracking demo"
  style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="encrypted-media; picture-in-picture; fullscreen"
  allowfullscreen
></iframe>

[Watch the demo on YouTube](https://www.youtube.com/watch?v=41ILoJbbnBY)
