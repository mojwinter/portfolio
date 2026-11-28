---
title: 16-bit RISC CPU
tagline: Verilog + FPGA
code: MW006
order: 6
year: 2025
status: COURSEWORK
color: red
stack: [Verilog, Intel Quartus Prime, ModelSim, FPGA]
summary: A pipelined RISC CPU with a custom instruction set, written in Verilog and synthesized to FPGA.
repo: RISC-CPU
formats:
  - medium: Verilog · Intel Quartus Prime
    action: { label: Source, value: github / RISC-CPU, href: https://github.com/mojwinter/RISC-CPU }
    tracks:
      - { title: "Datapath : ALU, multiplier, divider, register file" }
      - { title: "Pipeline : five stages with hazard detection" }
      - { title: "ISA : custom instruction set, arithmetic to branches" }
      - { title: "Control unit : fetch, decode, execute" }
  - medium: Verification
    action: { label: Target, value: FPGA }
    tracks:
      - { side: A, title: "Testbench : simulated in ModelSim" }
      - { side: B, title: "Synthesis : Intel Quartus Prime" }
notes:
  - { label: Context, text: "Queen's computer architecture coursework, team project." }
---

A five-stage pipelined CPU built up in phases: first the datapath and the arithmetic instructions, then immediates, loads and stores, then conditional branches, and finally a control unit that fetches, decodes and executes on its own.

It has hazard detection and a custom instruction set, was verified against a testbench in simulation, and was synthesized to an FPGA with Intel Quartus Prime.
