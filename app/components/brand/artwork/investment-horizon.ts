import { disc, line, plane, type PatternArtwork } from './types'

export const investmentHorizon = {
  'investment-horizon-01': {
    desktop: [
      plane('M430 610 C610 420 650 250 810 310 S1030 420 1230 265 V620Z', 'horizon', .65),
      plane('M530 620 C720 410 820 420 950 450 S1130 310 1230 350 V620Z', 'horizon'),
      line('M530 620 C720 410 820 420 950 450 S1130 310 1230 350', .6, 'gold'),
    ],
    mobile: [plane('M-25 345 C75 230 126 250 238 200 S354 135 425 195 V380Z', 'horizon'), line('M-25 345 C75 230 126 250 238 200 S354 135 425 195', .6, 'gold')],
  },
  'investment-horizon-02': {
    desktop: [
      disc(930, 205, 110),
      plane('M620 620 C760 420 872 225 1012 292 S1140 360 1240 290 V620Z', 'horizon'),
      plane('M760 620 C930 392 1020 452 1240 419 V620Z', 'horizon', .5),
      line('M620 620 C760 420 872 225 1012 292 S1140 360 1240 290', .6, 'gold'),
    ],
    mobile: [disc(345, 125, 64), plane('M120 380 C230 270 247 125 330 155 S390 210 430 165 V380Z', 'horizon')],
  },
  'investment-horizon-03': {
    desktop: [
      plane('M-20 480 C128 426 260 577 490 620 H-20Z', 'veil'),
      plane('M660 620 C760 450 840 280 1000 330 S1140 410 1240 285 V620Z', 'horizon'),
      line('M660 620 C760 450 840 280 1000 330 S1140 410 1240 285', .6, 'gold'),
    ],
    mobile: [plane('M200 380 C260 250 300 150 360 165 S400 210 430 175 V380Z', 'horizon'), line('M200 380 C260 250 300 150 360 165 S400 210 430 175', .6, 'gold')],
  },
  'investment-horizon-04': {
    desktop: [
      plane('M-20 30 Q160 8 420 28 H750 L714 42 H-20Z', 'veil'),
      plane('M440 77 Q760 57 1220 80 V93 H500Z'),
      plane('M140 132 Q370 118 820 135 L785 147 H160Z', 'veil', .6),
    ],
    mobile: [plane('M-20 28 Q100 13 265 28 L242 39 H-20Z', 'veil'), plane('M137 73 Q265 58 430 73 V85 H157Z')],
  },
} satisfies Record<string, PatternArtwork>
