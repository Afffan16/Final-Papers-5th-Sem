# Embedded Systems — 2026 exam focus

This is a readable transcription of the supplied `2026-exam-focus.txt`. Treat it as a classmate's exam guidance, not an official paper or syllabus.

## Paper shape

- **Q1: 15 marks of MCQs.** Give a reason with each answer. Review AVR, Arduino and STM32 basics: architecture, memory, I/O, PWM, ADC and controller differences.
- **Q2 onward: 35 marks written.** Expect theory, interface diagrams and code. Prepare the topics below.

## Topics to prepare

1. Compare controller architectures, especially AVR and STM32.
2. Explain UART, I²C and SPI; know their wires and master/slave or clocking roles.
3. Interface a DC motor to AVR through a driver; explain direction and PWM speed control.
4. Program an STM32 seven-segment display both directly and with multiplexing.
5. Write serial communication code for STM32 using the Arduino style covered in class. Assume 9600 baud when the question gives no baud rate.
6. Draw a controller-to-I/O-device block diagram and show the related input/output code.
7. Write AVR/Arduino SPI master and slave code for sending and receiving data.
8. Read an analog sensor with ADC and display the reading (the note mentions an LCD).
9. Review the OS lecture's definition, functions, and the terms *real-time* and *network-based*. Learn the other OS type names for MCQs.

## Marked out of scope in the note

- Week 10 interrupts.
- Week 16 STM32 timers.
- Week 17: the note says to review the OS types, with definitions for real-time and network-based and the remaining types by name.

The Week 17 lecture slides were not included with the supplied files, so the guide labels its OS summary as a short review based on this focus note.
