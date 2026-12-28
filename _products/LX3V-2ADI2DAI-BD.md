---
layout: product
title: "BD Module: 2-channel analog input/output (4~20mA)"
category: "Extension Board"
sku: LX3V-2ADI2DAI-BD
price: 58
stock: 2
image: /img/LX3V-2ADI2DAI-BD.jpg
images:
  - /img/LX3V-2ADI2DAI-BD.jpg
specs:
  - "LX3V-2ADI2DAI-BD: 2 * Analog Input / Analog Output (4~20mA)"
  - "LX3V-2ADV2DAV-BD: 2 * Analog Input / Output (-10V~10V)"
  - Power supply 24VDC ±10%, 50mA; 5VDC ±10%, 70mA (from PLC host)
  - "Occupied I/O points: None"
featured: false
---


WECON LX3V-2ADI2DAI-BD / LX3V-2ADV2DAV-BD is an analog I/O expansion board (BD module) for the LX3V compact PLC series. The ADI/DAI version provides 2 analog inputs and 2 analog outputs at DC 4~20mA, while the ADV/DAV version provides 2 analog inputs and 2 analog outputs at DC −10V~10V. The board is powered by the PLC host and occupies no I/O points.

### Key specifications (LX3V-2ADI2DAI-BD / LX3V-2ADV2DAV-BD)

**Common**

| Item | Specification |
| --- | --- |
| Power supply | 24VDC ±10%, 50mA; 5VDC ±10%, 70mA (powered by PLC host) |
| Insulation | No insulation in each PLC channel |
| Occupied points | None |

**Analog input (AD)**

| Item | LX3V-2ADI2DAI-BD | LX3V-2ADV2DAV-BD |
| --- | --- | --- |
| Analog input range | DC 4~20mA (input resistance 250KΩ); absolute maximum input: −2mA, +30mA | DC −10V~10V (input resistance 160KΩ); if the input voltage exceeds ±15V, the unit will be damaged |
| Rated range | 4~20mA: 0~2000 | −10V~10V: −2000~2000 |
| Maximum display range | −500~2048 | −2048~2048 |
| Resolution | 8uA [4mA~20mA / 2000] | 5mV [10V default scope 1/2000] |
| Precision | ±0.5% of full scale (4~20mA: ±0.08mA) | ±0.5% of full scale |
| AD conversion time | One PLC scanning cycle | One PLC scanning cycle |

**Analog output (DA)**

| Item | LX3V-2ADI2DAI-BD | LX3V-2ADV2DAV-BD |
| --- | --- | --- |
| Rated range | 4~20mA: 0~2000 | −10V~10V: −2000~2000 |
| Analog output | DC 4~20mA (external load resistance no less than 500Ω) | DC −10V~10V (external load resistance no less than 2KΩ) |
| Digital output | 12 bit binary | 12 bit binary |
| Resolution | 8uA [4mA~20mA / 2000] | 5mV [10V default scope 1/2000] |
| Precision | ±0.5% of full scale | ±0.5% of full scale |
| Conversion time | One PLC scanning cycle | One PLC scanning cycle |

Note (output characteristics): with an external load of 250Ω, 0~2000 is converted to 4~20mA (LX3V-2ADI2DAI-BD).

Further details are available on the [official WECON product page](https://www.we-con.com.cn/en/product_page/1821.html).