---
title: "UART-Based Data Transmission Between FPGAs"
group: "electronics"
date: "2025-08"
when: "Aug 2025"
summary: "A serial transmitter and receiver in Verilog, tested in simulation and then between two real boards."
tech: ["Verilog", "VHDL", "Quartus", "ModelSim", "Cyclone IV"]
links: [{"label": "Code on GitHub", "url": "https://github.com/Ravindu-Kuruppuarachchi/UART-Based-Data-Transmission-Between-FPGAs"}]
find: "fpga serial verilog digital"
fit: "cover"
image: "../../assets/uart.png"
alt: "Two FPGA boards wired together on a desk with their LEDs lit"
---
## The design

UART sends data one bit at a time over a single wire, with no shared clock. Both sides have to agree on the speed and find the start of each byte themselves.

- **Transmitter:** a shift register adds a start bit and a stop bit around each byte.
- **Receiver:** a four-state machine waits for the start bit, rejects false starts, collects eight bits, and accepts the byte only if the stop bit is valid.
- **Timing:** a counter divides the 50 MHz clock down to 115,200 baud.

## Testing

Test benches in Verilog and VHDL checked the design in ModelSim, including a loopback test that feeds the transmitter into the receiver. It was then built in Quartus for Cyclone IV boards. Pressing a button on a board sends a byte, and received data appears on the LEDs. A seven-segment display module is included too.
