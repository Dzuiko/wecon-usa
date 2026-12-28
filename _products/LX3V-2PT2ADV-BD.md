---
layout: product
title: "BD Module: 2-channel PT100 / 2-channel voltage input (-10V~10V)"
category: "Extension Board"
sku: LX3V-2PT2ADV-BD
price: 62
stock: 1
image: /img/LX3V-2PT2ADV-BD-1.jpg
images:
  - /img/LX3V-2PT2ADV-BD-1.jpg
specs:
  - "2 * thermal resistance input: PT100 sensor, 3 wires (CH1, CH2)"
  - "2 * analog voltage input: DC -10V~10V"
  - "Temperature compensation range: -100°C to +600°C, digital output in 0.1°C units"
  - "Overall accuracy: ±1% (temperature), ±0.5% of full scale (voltage)"
  - "Power supply: 5VDC ±10%, 70mA (powered by PLC host)"
featured: false
---

WECON LX3V-2PT2ADV-BD is an analog input BD module for the LX3V compact PLC series. It combines two PT100 temperature inputs (3-wire, with a compensation range of -100°C to +600°C reported in 0.1°C units) and two voltage inputs (DC -10V~10V) on one board. The module mounts directly on the PLC host, is powered by it, and occupies no I/O points.

### Key specifications (LX3V-2PT2ADV-BD)

**Temperature input (PT100)**

| Item | Specification |
| --- | --- |
| Analog input signal | PT100 sensor, 3 wires, 2 channels (CH1, CH2) |
| Sensor current | 1mA sensor: 100Ω (PT100) |
| Compensation range | -100°C to +600°C |
| Digital output | -1000 to 6000 (unit: 0.1°C) |
| Data format | 12 bits total: 11 bits for data, 1 bit for sign |
| Accuracy | 0.2°C – 0.3°C |
| Overall accuracy | ±1% |
| Conversion rate | 50ms |

**Analog input (voltage)**

| Item | Specification |
| --- | --- |
| Analog input range | DC -10V~10V (input resistance 160kΩ) |
| Caution | If the input voltage exceeds ±15V, the unit will be damaged |
| Rated range | -10V~10V: -2000~2000 |
| Maximum display range | -2048~2048 |
| Resolution | 5mV (10V default scope 1/2000) |
| Precision | ±0.5% of full scale |
| AD conversion time | One PLC scanning cycle |

**Common**

| Item | Specification |
| --- | --- |
| Power supply | 5VDC ±10%, 70mA (powered by PLC host) |
| Insulation | No insulation between PLC channels |
| Occupied points | None |

Further details are available on the [official WECON product page](https://www.we-con.com.cn/en/product_page/1819.html).
