<script setup lang="ts">
import { computed, useId } from 'vue'
import { getBrandPattern, type BrandPatternId, type BrandPatternLayout } from '~~/shared/brand-patterns'
import { brandPatternArtwork } from './artwork'
import type { PatternPaint } from './artwork/types'

const props = withDefaults(defineProps<{
  pattern: BrandPatternId
  layout?: BrandPatternLayout
  cover?: boolean
  intensity?: number
}>(), { layout: 'auto', intensity: 1, cover: false })
const definition = computed(() => getBrandPattern(props.pattern))
const artwork = computed(() => brandPatternArtwork[props.pattern])
const intensity = computed(() => Number.isFinite(props.intensity) ? Math.max(0, Math.min(1, props.intensity)) : 1)
// Vue's SSR-stable instance ID prevents gradient/clip collisions, including repeated variants.
const uid = `sc-pattern-${useId().replace(/[^\w-]/g, '-')}`
const views = ['desktop', 'mobile'] as const
const paint = (view: string, name?: PatternPaint) => name ? `url(#${uid}-${view}-${name})` : 'none'
</script>

<template>
  <div
    class="sc-brand-pattern" :class="[`sc-brand-pattern--${layout}`, { 'sc-brand-pattern--divider': definition.placements[0] === 'divider', 'sc-brand-pattern--cover': cover }]"
    :data-brand-pattern="pattern" aria-hidden="true" inert :style="{ opacity: intensity }"
  >
    <svg
      v-for="view in views" :key="view" :class="`sc-brand-pattern__${view}`" :viewBox="definition.viewBox[view]"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" :preserveAspectRatio="cover ? (view === 'mobile' ? 'xMaxYMid slice' : 'xMidYMid slice') : 'xMidYMid meet'"
    >
      <defs>
        <linearGradient :id="`${uid}-${view}-plane`" x1="15%" y1="100%" x2="85%" y2="0%">
          <stop offset="0" stop-color="var(--sc-primary)" stop-opacity="calc(.02 * var(--sc-pattern-tone))" />
          <stop offset=".5" stop-color="var(--sc-primary)" stop-opacity="calc(.62 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-gold)" stop-opacity="calc(.38 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-return`" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0" stop-color="var(--sc-primary)" stop-opacity="calc(.12 * var(--sc-pattern-tone))" />
          <stop offset=".55" stop-color="var(--sc-primary)" stop-opacity="calc(.8 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-gold)" stop-opacity="calc(.24 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-veil`" x1="20%" y1="100%" x2="70%" y2="0%">
          <stop offset="0" stop-color="var(--sc-primary)" stop-opacity="calc(0 * var(--sc-pattern-tone))" />
          <stop offset=".6" stop-color="var(--sc-gold)" stop-opacity="calc(.42 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-primary)" stop-opacity="calc(.3 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-line`" gradientUnits="userSpaceOnUse" x1="0" :x2="view === 'desktop' ? 1200 : 400" y1="0" y2="0">
          <stop offset="0" stop-color="var(--sc-primary)" stop-opacity="calc(.55 * var(--sc-pattern-tone))" />
          <stop offset=".58" stop-color="var(--sc-primary)" stop-opacity="calc(.9 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-gold)" stop-opacity="calc(.7 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-gold`" gradientUnits="userSpaceOnUse" x1="0" :x2="view === 'desktop' ? 1200 : 400" y1="0" y2="0">
          <stop offset="0" stop-color="var(--sc-primary)" stop-opacity="calc(.65 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-gold)" stop-opacity="calc(.95 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-quiet`" gradientUnits="userSpaceOnUse" x1="0" :x2="view === 'desktop' ? 1200 : 400" y1="0" y2="0">
          <stop stop-color="var(--sc-primary)" stop-opacity="calc(.55 * var(--sc-pattern-tone))" />
          <stop offset="1" stop-color="var(--sc-primary)" stop-opacity="calc(.22 * var(--sc-pattern-tone))" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-edge`" gradientUnits="userSpaceOnUse" x1="0" :x2="view === 'desktop' ? 1200 : 400" y1="0" y2="0">
          <stop stop-color="var(--sc-background)" stop-opacity=".95" />
          <stop offset="1" stop-color="var(--sc-cream)" stop-opacity=".8" />
        </linearGradient>
        <linearGradient :id="`${uid}-${view}-horizon`" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" :y2="view === 'desktop' ? 600 : 360">
          <stop stop-color="var(--sc-gold)" stop-opacity="calc(.35 * var(--sc-pattern-tone))" />
          <stop :offset="view === 'desktop' ? .45 : .4" stop-color="var(--sc-primary)" stop-opacity="calc(.62 * var(--sc-pattern-tone))" />
          <stop :offset="view === 'desktop' ? .68 : .55" stop-color="var(--sc-primary)" stop-opacity="calc(.2 * var(--sc-pattern-tone))" />
          <stop :offset="view === 'desktop' ? .8 : .66" stop-color="var(--sc-primary)" stop-opacity="0" />
        </linearGradient>
        <clipPath :id="`${uid}-${view}-clip`"><path :d="view === 'desktop' ? `M0 0H1200V${definition.placements[0] === 'divider' ? 160 : 600}H0Z` : `M0 0H400V${definition.placements[0] === 'divider' ? 100 : 360}H0Z`" /></clipPath>
      </defs>
      <g :clip-path="`url(#${uid}-${view}-clip)`" stroke-linecap="round" stroke-linejoin="round">
        <path
          v-for="(shape, index) in artwork[view]" :key="index" :d="shape.d"
          :fill="paint(view, shape.fill)" :stroke="paint(view, shape.stroke)"
          :stroke-width="shape.strokeWidth" :opacity="shape.opacity" vector-effect="non-scaling-stroke"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.sc-brand-pattern { --sc-pattern-tone: 1; display: block; width: 100%; min-width: 0; overflow: hidden; container-type: inline-size; pointer-events: none; user-select: none; }
.sc-brand-pattern > svg { display: block; width: 100%; height: auto; overflow: hidden; }
.sc-brand-pattern--cover, .sc-brand-pattern--cover > svg { height: 100%; }
.sc-brand-pattern > .sc-brand-pattern__mobile { display: none; }
.sc-brand-pattern--mobile > .sc-brand-pattern__desktop { display: none; }
.sc-brand-pattern--mobile > .sc-brand-pattern__mobile { display: block; }
@container (max-width: 1023px) {
  .sc-brand-pattern--auto > .sc-brand-pattern__desktop { display: none; }
  .sc-brand-pattern--auto > .sc-brand-pattern__mobile { display: block; }
}
/* Cream-on-dark needs less alpha than olive-on-ivory. Follow the existing theme contract. */
:global(:root[data-theme="dark"]) .sc-brand-pattern { --sc-pattern-tone: .55; }
@media (prefers-color-scheme: dark) {
  :global(:root:not([data-theme="light"])) .sc-brand-pattern { --sc-pattern-tone: .55; }
}
@media (forced-colors: active) { .sc-brand-pattern { visibility: hidden; } }
</style>
