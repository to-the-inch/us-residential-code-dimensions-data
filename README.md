# US Residential Building Code Dimensions & Field BOM Reference Data (2026)

Machine-readable CSV and JSON reference datasets—plus a zero-dependency Node.js calculation module—encoding verified North American residential dimensions, code clearances, and field Bill of Materials (BOM) math in dual US Imperial and SI Metric units.

Covers 6 core residential architectural and civil DIY domains:

- **Subsurface Drainage (`OUT-01`)**: Trench dimensions, 1% minimum slope, 4" SDR-35 rigid PVC pipe displacement (`0.097 ft³/lin ft`), washed `#57` angular stone, and non-woven geotextile burrito wrap (`IRC R405.1`, `LSU AgCenter`, `WSU Extension`, `FDOT 443-001`).
- **Paver Patio Base & Hardscape (`OUT-02`)**: Standard (`4"`), clay/freeze-thaw (`6"`), and driveway (`8"–10"`) aggregate base depths, `1.0"` ASTM C33 bedding sand, `6"` perimeter over-dig for edge-restraint spikes, and compaction shrinkage factors (`ICPI / CMHA`, `ASTM C33`).
- **Living Room Rug & Seating Proportions (`INT-01`)**: `18"–24"` bare floor perimeter rule, `6"–12"` sofa arm overhang, `14"–18"` coffee table reach, and `30"–36"` traffic walkways (`ASID Space Guidelines`).
- **Bathroom Clearances & Wall Rough-Ins (`INT-02`)**: Legal code minimums vs. comfort targets for toilet centerline (`15"` IRC / `18"` NKBA), front clearance (`21"` / `30"`), shower interior (`30"×30"` / `36"×36"`), and wall elevations (`IRC R307.1`, `IPC 405.3.1`, `NKBA`, `ADA 603`).
- **Walk-In Closet Ergonomics (`INT-03`)**: `24"` hanging depth, `30"–36"` center aisle, `40" & 80"` double-hang rod elevations, and `10'–12'` minimum island width (`NKBA Storage Guidelines`).
- **TV Mounting Height & 4K Viewing Distance (`INT-04`)**: `42"` seated eye-level datum, `0°` neutral neck tilt vs. `15°` ergonomic ceiling, lower-biased VESA bolt offset, and `SMPTE 30°` / `THX 40°` viewing cone geometry (`SMPTE EG 18`, `THX`, `VESA FDMI`, `NEC 400.8`).

## Interactive Scale Blueprints & Calculators

Visual blueprints, printable specification plates, and interactive calculators built on these verified standards:

- **[ToTheInch.com](https://totheinch.com/)** — Architectural Reference Archive & Master Clearance Ledger
- **[French Drain Diagram & Gravel Calculator](https://totheinch.com/french-drain-diagram/)** — 3D cutaway, 1% longitudinal slope profile, and 50-ft BOM estimator
- **[Paver Patio Base Diagram & Tonnage Calculator](https://totheinch.com/paver-patio-base/)** — Dense-graded vs. open-graded excavation matrix
- **[Living Room Rug Size Diagram & Fit Validator](https://totheinch.com/rug-size-guide-living-room/)** — Scaled 6×9, 8×10, 9×12, and 10×14 room layouts
- **[Bathroom Layout Dimensions & IRC/NKBA Validator](https://totheinch.com/bathroom-layout-dimensions/)** — Scaled 5×8, 6×8, and 8×10 floor plans + wall elevations
- **[Walk-In Closet Dimensions & Rod Capacity Planner](https://totheinch.com/walk-in-closet-dimensions/)** — Single-wall, galley, U-shape, and island layouts
- **[TV Mounting Height & 4K Viewing Distance Calculator](https://totheinch.com/tv-mounting-height-calculator/)** — Live side-elevation SVG, VESA wall markout, and over-fireplace tilt audit

## Quick Reference: Legal Code Minimum vs. Recommended Target

| Sheet | Element | Code / Minimum (US / SI) | Recommended Target (US / SI) | Governing Authority |
| :--- | :--- | :--- | :--- | :--- |
| `OUT-01` | French Drain Trench & Slope | `12" W × 18" D · 1.0%` (`305 × 457 mm`) | `12"–18" W × 18"–24" D · 1.5%` | IRC R405.1 · LSU AgCenter |
| `OUT-02` | Paver Patio Base + Sand | `4" Base + 1" Sand` (`102 + 25 mm`) | `6" Base + 1" C33 Sand` (`152 + 25 mm`) | ICPI / CMHA · ASTM C33 |
| `INT-01` | Living Room Rug Border | `8"–12"` (`203–305 mm`) | `18"–24"` (`457–610 mm`) | ASID Space Guidelines |
| `INT-02` | Toilet Centerline & Front | `15" CL · 21" Front` (`381 / 533 mm`) | `18" CL · 30" Front` (`457 / 762 mm`) | IRC R307.1 · IPC 405.3.1 · NKBA |
| `INT-03` | Double-Sided Walk-In Closet | `78" W (30" Aisle)` (`198 cm`) | `84" W (36" Aisle)` (`213 cm`) | NKBA Storage Guidelines |
| `INT-04` | TV Screen Center Height | `40"–44" AFF` (`1016–1118 mm`) | `42" AFF (0° tilt)` (`1067 mm`) | SMPTE EG 18 · THX · VESA |

## Usage

```bash
node bom-and-clearance-calc.mjs
```

Or import individual solvers in Node.js (ESM, zero dependencies):

```js
import { calcFrenchDrainBom, calcPaverPatioBom, calcTvMounting } from './bom-and-clearance-calc.mjs';

console.log(calcFrenchDrainBom({ lengthFt: 50, widthIn: 12, depthIn: 18, slopePct: 1.0 }));
console.log(calcTvMounting({ diagonalIn: 65, eyeHeightIn: 42, viewingDistanceFt: 8.5 }));
```

## Files

- `residential-clearances-2026.csv` — 33-row flat reference table with US Imperial and SI Metric columns plus governing standard citations.
- `residential-dimensions-rules.json` — Structured JSON parameters, material densities, waste/compaction factors, and clearance thresholds.
- `bom-and-clearance-calc.mjs` — Runnable zero-dependency Node.js module implementing the field BOM and ergonomic formulas.
- `LICENSE` — MIT License for code; datasets published under CC BY 4.0.

## Primary Reference Bodies

- International Code Council (ICC) — International Residential Code (IRC 2021/2024) & International Plumbing Code (IPC)
- National Kitchen & Bath Association (NKBA) — Kitchen & Bathroom Planning Guidelines
- Concrete Masonry & Hardscapes Association (CMHA / formerly ICPI) — Interlocking Concrete Pavement Tech Specs
- ASTM International — C33 Concrete Sand & #57 Coarse Aggregate Gradations
- Society of Motion Picture and Television Engineers (SMPTE EG 18) & THX Viewing Angle Recommendations
- LSU AgCenter, WSU Extension & FDOT Standard Plans Index 443-001
