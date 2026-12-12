import { line, plane, ring, type PatternArtwork } from './types'

// Keep the route visible outside authentic screenshot bounds; retain a fine secondary seam.
const path = (d: string, opacity = 1) => line(d, opacity, 'line', 2.25)
const marker = (x: number, y: number, r = 7) => ({ ...ring(x, y, r), strokeWidth: 2 })

export const guidedPath = {
  'guided-path-01': {
    desktop: [
      path('M640 615 H690 Q730 615 730 575 V210 Q730 170 770 170 H1230'),
      line('M748 620 V228 Q748 188 788 188 H1230', .5, 'quiet'),
      marker(730, 300), marker(1050, 170),
    ],
    mobile: [path('M386 315 V90 Q386 70 406 70 H440'), marker(386, 180, 6)],
  },
  'guided-path-02': {
    desktop: [
      path('M45 380 H265 Q310 380 310 335 V302 Q310 257 355 257 H510 Q555 257 555 302 V360 Q555 405 600 405 H777 Q822 405 822 360 V330 Q822 285 867 285 H1170'),
      marker(453, 257), marker(689, 405),
    ],
    mobile: [path('M330 30 V78 Q330 104 304 104 H292 Q266 104 266 130 V202 Q266 228 292 228 H310 Q336 228 336 254 V337'), marker(266, 166, 6)],
  },
  'guided-path-03': {
    desktop: [
      path('M785 591 V426 Q785 409 800 400 L1018 274 V151 Q1018 134 1033 125 L1220 17'),
      plane('M1001 258 L1034 239 V259 L1001 278Z', 'return'),
      line('M804 600 V442 L1000 329', .35, 'quiet'),
    ],
    mobile: [path('M275 379 V246 Q275 232 287 225 L412 153'), plane('M265 222 L292 206 V225 L265 241Z', 'return')],
  },
  'guided-path-04': {
    desktop: [path('M100 93 H480 Q505 93 518 71 L527 55 Q540 33 565 33 H660 Q685 33 698 55 L707 71 Q720 93 745 93 H1100'), marker(609, 33, 6)],
    mobile: [path('M18 68 H124 Q140 68 148 54 L154 44 Q162 30 178 30 H222 Q238 30 246 44 L252 54 Q260 68 276 68 H382'), marker(200, 30, 5)],
  },
} satisfies Record<string, PatternArtwork>
