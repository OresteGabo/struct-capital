// Enum-style constants keep autocomplete and literal types while remaining compatible
// with the repository’s Node TypeScript scripts (which strip types without enum transforms).
export const BrandPattern = {
  CapitalArc01: 'capital-arc-01',
  CapitalArc02: 'capital-arc-02',
  CapitalArc03: 'capital-arc-03',
  CapitalArc04: 'capital-arc-04',
  StructuralFold01: 'structural-fold-01',
  StructuralFold02: 'structural-fold-02',
  StructuralFold03: 'structural-fold-03',
  StructuralFold04: 'structural-fold-04',
  ScCut01: 'sc-cut-01',
  ScCut02: 'sc-cut-02',
  ScCut03: 'sc-cut-03',
  ScCut04: 'sc-cut-04',
  InvestmentHorizon01: 'investment-horizon-01',
  InvestmentHorizon02: 'investment-horizon-02',
  InvestmentHorizon03: 'investment-horizon-03',
  InvestmentHorizon04: 'investment-horizon-04',
  GuidedPath01: 'guided-path-01',
  GuidedPath02: 'guided-path-02',
  GuidedPath03: 'guided-path-03',
  GuidedPath04: 'guided-path-04',
  CapitalContour01: 'capital-contour-01',
  CapitalContour02: 'capital-contour-02',
  CapitalContour03: 'capital-contour-03',
  CapitalContour04: 'capital-contour-04',
} as const

export type BrandPattern = typeof BrandPattern[keyof typeof BrandPattern]

export const brandPatternFamilies = {
  'capital-arc': 'Capital Arc',
  'structural-fold': 'Structural Fold',
  'sc-cut': 'SC Cut',
  'investment-horizon': 'Investment Horizon',
  'guided-path': 'Guided Path',
  'capital-contour': 'Capital Contour',
} as const

export type BrandPatternFamily = keyof typeof brandPatternFamilies
export type BrandPatternId = BrandPattern
export type BrandPatternTheme = 'light' | 'dark'
export type BrandPatternLayout = 'auto' | 'desktop' | 'mobile'
export type BrandPatternPlacement = 'hero' | 'section' | 'divider'

export interface BrandPatternDefinition {
  id: BrandPatternId
  name: string
  family: BrandPatternFamily
  placements: readonly BrandPatternPlacement[]
  themes: readonly BrandPatternTheme[]
  viewBox: { desktop: string, mobile: string }
  mobileTreatment: string
  defaults: { layout: BrandPatternLayout, intensity: number }
}

function define(id: BrandPatternId, name: string, placements: BrandPatternPlacement[], mobileTreatment: string): BrandPatternDefinition {
  const family = id.slice(0, -3) as BrandPatternFamily
  const divider = placements[0] === 'divider'
  return {
    id, family, name, placements, themes: ['light', 'dark'],
    viewBox: { desktop: divider ? '0 0 1200 160' : '0 0 1200 600', mobile: divider ? '0 0 400 100' : '0 0 400 360' },
    mobileTreatment, defaults: { layout: 'auto', intensity: 1 },
  }
}

export const brandPatterns: readonly BrandPatternDefinition[] = [
  define(BrandPattern.CapitalArc01, 'Low sweep', ['hero'], 'Three low curves beneath the product.'),
  define(BrandPattern.CapitalArc02, 'Open fan', ['hero'], 'Three open curves on the right.'),
  define(BrandPattern.CapitalArc03, 'Paired banks', ['section'], 'One short bank entering from the right.'),
  define(BrandPattern.CapitalArc04, 'Tangent interval', ['divider'], 'One shallow arc with an open interval.'),
  define(BrandPattern.StructuralFold01, 'Crossing planes', ['hero'], 'One plane and a narrow return face.'),
  define(BrandPattern.StructuralFold02, 'Upright return', ['hero', 'section'], 'One upright fold; rear plane omitted.'),
  define(BrandPattern.StructuralFold03, 'Offset canopy', ['section'], 'One clipped corner canopy.'),
  define(BrandPattern.StructuralFold04, 'Flat seam', ['divider'], 'Short edge-anchored seam with visible underside.'),
  define(BrandPattern.ScCut01, 'Staggered blades', ['hero'], 'Two unequal cuts; no ascending sequence.'),
  define(BrandPattern.ScCut02, 'Open elbow', ['section'], 'One corner elbow with an open centre.'),
  define(BrandPattern.ScCut03, 'Detached facets', ['section'], 'One compact facet at the right edge.'),
  define(BrandPattern.ScCut04, 'Balance tabs', ['divider'], 'Three small tabs with shortened rules.'),
  define(BrandPattern.InvestmentHorizon01, 'Quiet saddle', ['hero'], 'One shallow layer beneath the product.'),
  define(BrandPattern.InvestmentHorizon02, 'Offset disc', ['section'], 'Clipped disc behind a single ridge.'),
  define(BrandPattern.InvestmentHorizon03, 'Open valley', ['section'], 'One low bank; opposing bank omitted.'),
  define(BrandPattern.InvestmentHorizon04, 'Distant strata', ['divider'], 'Two separated bands with cropped ends.'),
  define(BrandPattern.GuidedPath01, 'Side passage', ['hero'], 'One bend and one quiet ring.'),
  define(BrandPattern.GuidedPath02, 'Three turns', ['section'], 'Short vertical meander beside the product.'),
  define(BrandPattern.GuidedPath03, 'Angular detour', ['section'], 'One structural turn and a small facet.'),
  define(BrandPattern.GuidedPath04, 'Interrupted link', ['divider'], 'Short offset bridge and one marker.'),
  define(BrandPattern.CapitalContour01, 'Open chamber', ['hero'], 'Three open returns at the outside edge.'),
  define(BrandPattern.CapitalContour02, 'Corner terrace', ['section'], 'Two spacious corner returns.'),
  define(BrandPattern.CapitalContour03, 'Broken isobands', ['section'], 'One broken band with two terminal cuts.'),
  define(BrandPattern.CapitalContour04, 'Contour gate', ['divider'], 'One bracket and an unequal opposite stroke.'),
]

export function getBrandPattern(id: BrandPatternId): BrandPatternDefinition {
  const pattern = brandPatterns.find(item => item.id === id)
  if (!pattern) throw new Error(`Unknown brand pattern: ${id}`)
  return pattern
}
