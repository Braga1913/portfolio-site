---
title: Building a wireless 3DoF head tracker by hand
date: '2026-12-27'
excerpt: >-
  My first mechanical build: a wireless 3DoF head tracker cut from PVC sheet,
  built around a XIAO ESP32-C3 and MPU-6500, with a startup bias trick for the
  gyro.
tags:
  - XIAO Head Tracker Live Link
  - Hardware
  - Head Tracking
---
I wanted a head tracker for camera and character work without buying one. The plan was simple: a small wireless box that mounts on a headset and streams yaw, pitch and roll to my PC. I would make the enclosure myself from local materials, wire the electronics, and write the firmware and PC-side tooling.

This was the first time I built something mechanical from scratch. Most of my work is software and animation, so cutting a real enclosure, finding out which switch state charges the battery, and chasing a sensor that would not stay still turned into a longer lesson than the code.

## What went into it

- **XIAO ESP32-C3** — Wi-Fi, UDP transmission, and onboard Li-Po charging.
- **MPU-6500** — 3DoF head orientation (yaw, pitch, roll).
- **524350 Li-Po battery** — roughly 1,000–1,200 mAh for wireless power.
- **3-pin slide switch** — wired in series between `BAT+` and the XIAO to control power and charging.
- **Enclosure** — 5–6 mm PVC / UPVC foam (celuka) sheet, cut by hand with a hacksaw.
- **Adhesives** — PVC solvent cement or gel superglue for the shell, hot glue for internal mounting.

I started with foam board, but it was too flimsy. Moving to the thicker celuka sheet solved that, at the cost of making every cut something I had to plan before committing the blade.

<figure>
  <img src="/blog/wireless-head-tracker/head-tracker.jpeg" alt="Hand holding the finished white and red PVC head tracker box above a pair of black headphones, with the USB-C port visible on the side." style="max-width: 380px; display: block; margin-left: auto; margin-right: auto;" />
  <figcaption>The assembled enclosure in hand, with the USB-C port facing out.</figcaption>
</figure>

## How the box is laid out

The enclosure has two levels. The battery lies flat on the bottom floor. A roof over it forms the second-floor deck, and all three other parts sit on that deck.

![Enclosure blueprint: top view of the second floor and a side cross-section showing the battery on the floor, roof deck, and the ESP32, MPU-6500, and slide switch on the second floor](/blog/wireless-head-tracker/blueprint.svg)

- **First floor:** the 524350 Li-Po sits horizontally on the floor of the box.
- **Second floor:** the XIAO ESP32-C3 is at the front-left, facing forward, held in place by small walls around its pocket.
- **Second floor center:** the MPU-6500 sits in the middle, also facing forward, aligned with the ESP32's direction.
- **Second floor back-left:** the 3-pin slide switch is on the backward-left side.

Keeping the footprint rectangular and stacking the parts this way meant I could cut flat side walls and a simple roof instead of shaping a custom shell.

## Cutting the shell by hand

I had never cut an enclosure before, and the thick PVC sheet was the part I was least sure about. A hacksaw worked, but it is not a precision tool. Each wall needed marking, cutting and cleaning up before glue-up. The shell went together with PVC solvent cement or gel superglue, and the internal mounts were fixed with hot glue once the layout was clear.

## The charging switch caught me out

The tracker sent packets fine over USB but went dead on battery. The reason was the slide switch: the battery only charges over USB-C when the switch is left **ON**. I had assumed the switch would isolate the battery while charging, so I spent a while checking wiring that turned out to be fine.

The charging LED did not help at first either. The XIAO's faint versus bright red LED made it unclear whether the board was charging or just running from both power sources. Once I kept the switch ON, charging was consistent.

I also tried a 33W phone charger hoping it would speed things up. That did not help: the XIAO's onboard charging chip limits current to roughly 350–400 mA. For a 1,000–1,200 mAh battery, a full charge takes about 2.5–3.5 hours no matter how powerful the charger is.

## Keeping the gyro honest

The MPU-6500 would not sit at zero when the tracker was still. Even a small offset in the gyro reading turns into continuous drift, so neutral would slowly rotate away from where I set it.

The fix was a bias capture at rest. When the tracker starts up and is held still, the firmware averages the gyro readings and stores that as the bias. Every live reading has that bias subtracted before it is used. It is a simple calibration step, but it made the difference between a tracker that slowly wandered and one that stayed usable while the head was still.

## Getting packets into OpenTrack

On the wireless side, the XIAO ESP32-C3 connects to the local Wi-Fi network and sends UDP packets to my PC on port `4242`. To test the hardware on battery without opening the Arduino IDE every time, I used two standalone Python scripts: `udp_listen.py` to watch incoming packets and `udp_send_check.py` to send test packets from the PC.

OpenTrack's **UDP over network** input would not accept plain text pings. It expects a **48-byte binary packet**: six little-endian IEEE 754 `double` values for `[x, y, z, yaw, pitch, roll]`. Once the packet format was right, I still had to keep the port binding clean and give `opentrack.exe` firewall access so it could receive the stream.

That was the most frustrating part of the build. Serial logs and UDP test scripts showed data arriving, yet OpenTrack's squid preview stayed frozen. Running a Python test script sometimes seemed to wake the pipeline up, then it froze again. The hardware was sending packets; the receiver side was just much less forgiving than a simple UDP listener.

## What I took away

- Pick the enclosure material early. Foam board was easy to cut and too weak; celuka sheet was the right strength and needed real cutting time.
- Read the charging behaviour of the board, not just the wiring. The slide switch state mattered over USB, and the charger's wattage was irrelevant because the onboard chip capped the current.
- A gyro needs a resting bias capture. Subtracting the startup bias is cheap and stops the slow drift.
- Test the exact packet format the receiver wants. A working UDP sender proves nothing if the bytes are wrong or the port is not reaching the target application.
