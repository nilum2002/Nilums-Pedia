---
title: 8-bit Nano Processor Design with VHDL
summary: A reprogrammable 8-bit processor designed in VHDL and deployed on a Xilinx Basys 3 FPGA board.
dates: April 2025
technologies: ["VHDL", "Xilinx Vivado", "Basys3 FPGA"]
repositoryUrl: https://github.com/nilum2002/Nano_processor_4_bit
draft: false
---

## Instruction set

The processor supports three instructions. The repository includes a test program that sums the integers from 1 to 3.

- **MOVI** loads an immediate value into a register.
- **ADD** adds register values.
- **JZR** jumps to another instruction if the specified register holds zero.
