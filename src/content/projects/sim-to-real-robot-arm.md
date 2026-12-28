---
title: Sim-to-Real Framework for a 2-DOF Robot Arm
summary: Students can train a reinforcement learning policy in MuJoCo and run it on an ESP32-C3 to control a physical robot arm. A MicroPython library connects the two parts of the exercise.
dates: December 2026
role: Project contributor
technologies:
  - Reinforcement learning
  - MuJoCo
  - MicroPython
  - ESP32-C3
repositoryUrl: https://github.com/nilum2002/Sim-To-Real
draft: false
---

## Learning through robotics

This STEM education project helps students explore reinforcement learning (RL) with a robot arm that has two degrees of freedom. Students can see how a **policy**, the rule a robot learns for choosing its next action, affects the arm’s movement.

## From simulation to hardware

1. **Train in MuJoCo.** Use a simulated arm to train the policy and observe how it controls the two joints.
2. **Transfer the policy.** Use the MicroPython library to deploy the trained policy to the ESP32-C3.
3. **Run the physical arm.** The microcontroller runs the policy locally, letting students compare the real arm’s motion with the simulation.
