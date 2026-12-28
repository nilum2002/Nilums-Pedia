---
title: Autonomous Object Detection, Collection & Placement Robot
summary: A Kobuki QBot2 detects objects, locates them in 3D, and autonomously collects and places them.
dates: March–July 2026
technologies: ["ROS 2 Jazzy", "YOLOv8 Nano", "Python", "OpenCV", "Kinect RGB-D", "Kobuki QBot2", "Gazebo", "SMACH"]
repositoryUrl: https://github.com/IntellisenseLab/final-project-botzilla
draft: false
---

## Perception and control

YOLOv8 Nano detects targets in camera images. The system uses point clouds from a Kinect RGB-D camera to locate each target in three dimensions. A SMACH state machine coordinates the robot’s actions on a Raspberry Pi 5.
