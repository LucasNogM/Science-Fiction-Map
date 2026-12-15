# World map

**Contents**

<!-- toc -->
- [Introduction](#introduction)
- [Source and license](#source-and-license)
- [Drawing it again](#drawing-it-again)
<!-- /toc -->

## Introduction

`world-110m.json` holds the countries the traditions screen draws its map with, already
projected: one SVG path per country, in whole pixels of a frame 1,000 px wide, with the country's
ISO code and name. `projection.ts` is the projection, Equal Earth, which keeps areas true; the page
uses it with the frame of the JSON to place each country's capital.

Antarctica is left out: no work of the map was published there.

## Source and license

[Natural Earth](https://www.naturalearthdata.com/), 1:110m Cultural Vectors, Admin 0 – Countries,
version 5.1.1. Natural Earth is in the public domain: no permission is needed and no credit is
required, though the page credits it on the traditions screen.

## Drawing it again

Download `ne_110m_admin_0_countries.zip` from
`https://naciscdn.org/naturalearth/110m/cultural/ne_110m_admin_0_countries.zip`, then:

```
node web/scripts/world-map.ts <path to the zip>
```

The script reads the shapes and the attribute table from the zip without unpacking it.
