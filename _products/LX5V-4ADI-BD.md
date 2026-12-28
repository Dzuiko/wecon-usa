---
layout: product
title: "BD Module: 4-channel analog input (4~20mA)"
category: "Extension Board"
sku: LX5V-4ADI-BD
price: 68
stock: 1
image: /img/LX5V-4ADI-BD-1.jpg
images:
  - /img/LX5V-4ADI-BD-1.jpg
specs:
  - "4 * Analog Input (4~20mA)"
  - "Analog input range: DC 4mA to 20mA (input resistor 250Ω); absolute max input: -2mA, +30mA"
  - "Rated range: 4mA to 20mA: 0 to 2000; resolution 8µA (12-bit)"
  - "Comprehensive precision: ±0.5% of full scale (4mA to 20mA: ±0.08mA)"
  - "Power supply: 5VDC ±10%, 70mA (provided internally by the host)"
featured: false
---

WECON LX5V-4ADI-BD is a 4-channel analog input BD module for the LX5V compact PLC series, accepting DC 4mA to 20mA current signals. A companion variant, the LX5V-4ADV-BD, accepts DC -10V to 10V voltage signals. The board mounts directly on the PLC host and is powered by it; it operates through data registers, so it occupies no I/O points and is not limited by the main PLC's standard maximum control points.

### Key specifications (LX5V-4ADI-BD / LX5V-4ADV-BD)

**Common**

| Item | Specification |
| --- | --- |
| Power supply | 5VDC ±10%, 70mA (provided internally by the host) |
| Points occupied | 0 points — operates through data registers, not limited by the main PLC's standard max control points |
| Insulation | No insulation between the channels of the module |
| A/D conversion time | One scan cycle (conversion after the ladder diagram END instruction executes, updating the BD channel map value) |

**Analog input (AD)**

| Item | LX5V-4ADI-BD | LX5V-4ADV-BD |
| --- | --- | --- |
| Analog input range | DC 4mA to 20mA (input resistor 250Ω); absolute max input: -2mA, +30mA | DC -10V to 10V (input resistor 160kΩ); input exceeding ±15V will damage the unit |
| Rated range | 4mA to 20mA: 0 to 2000 (recommended) | -10V to 10V: -2000 to 2000 (recommended) |
| Maximum display range | -500 to 2048 | -2048 to 2048 |
| Resolution | 8µA (4mA to 20mA / 2000) | 5mV (10V default range 1/2000) |
| Comprehensive precision | ±0.5% of full scale (4mA to 20mA: ±0.08mA) | ±0.5% of full scale |

Further details are available on the [official WECON product page](https://www.we-con.com.cn/en/product_page/2801.html).
