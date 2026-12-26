#!/usr/bin/env node
/**
 * Zero-dependency reference solver for US residential building-code clearances,
 * field Bills of Materials (BOM), and ergonomic room geometry.
 *
 * Source rules: residential-dimensions-rules.json (IRC, IPC, NKBA, ICPI/CMHA, ASID, SMPTE/THX)
 * Interactive blueprints & calculators: https://totheinch.com/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const RULES = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'residential-dimensions-rules.json'), 'utf8'),
);

/**
 * Compute French drain #57 stone volume/tonnage (accounting for 4" SDR-35 pipe displacement)
 * and total slope drop across a linear run.
 */
export function calcFrenchDrainBom({ lengthFt = 50, widthIn = 12, depthIn = 18, slopePct = 1.0, topsoilCapIn = 4 } = {}) {
  const r = RULES.domains.frenchDrain;
  const stoneDepthIn = Math.max(6, depthIn - topsoilCapIn);
  const grossStoneCuFt = lengthFt * (widthIn / 12) * (stoneDepthIn / 12);
  const pipeDisplacementCuFt = lengthFt * r.pipeDisplacementCuFtPerLinFt;
  const netStoneCuFt = Math.max(0, grossStoneCuFt - pipeDisplacementCuFt);
  const netStoneCuYd = netStoneCuFt / 27;
  const orderCuYd = netStoneCuYd * r.openGradedWasteFactor;
  const orderTons = orderCuYd * r.stoneTonsPerCuYd;
  const totalDropIn = lengthFt * 12 * (slopePct / 100);
  const pipeSticks10ft = Math.ceil(lengthFt / 10);

  return {
    lengthFt,
    widthIn,
    depthIn,
    slopePct,
    meetsMinSlope: slopePct >= r.minSlopePercent,
    totalDropIn: Number(totalDropIn.toFixed(2)),
    outletDepthIn: Number((depthIn + totalDropIn).toFixed(2)),
    netStoneCuYd: Number(netStoneCuYd.toFixed(2)),
    orderStoneCuYd: Number(orderCuYd.toFixed(2)),
    orderStoneTons: Number(orderTons.toFixed(2)),
    pipeSticks10ft,
  };
}

/**
 * Compute paver patio excavation depth, 6" over-dig footprint, compacted base tonnage,
 * and 1" ASTM C33 bedding sand cubic yards.
 */
export function calcPaverPatioBom({ lengthFt = 16, widthFt = 12, tier = 'standardPatio', baseType = 'dense' } = {}) {
  const r = RULES.domains.paverPatioBase;
  const t = r.tiers[tier] || r.tiers.standardPatio;
  const overdigFt = (r.overdigPerSideIn * 2) / 12;
  const digLengthFt = lengthFt + overdigFt;
  const digWidthFt = widthFt + overdigFt;
  const baseAreaSqFt = digLengthFt * digWidthFt;
  const paverAreaSqFt = lengthFt * widthFt;

  const compactionFactor = baseType === 'open' ? r.openGradedCompactionFactor : r.denseGradedCompactionFactor;
  const tonsPerCuYd = baseType === 'open' ? r.openGradedTonsPerCuYd : r.denseGradedTonsPerCuYd;

  const baseCuYd = ((baseAreaSqFt * (t.baseIn / 12)) / 27) * compactionFactor;
  const baseTons = baseCuYd * tonsPerCuYd;
  const sandCuYd = (paverAreaSqFt * (t.sandIn / 12)) / 27;
  const sandTons = sandCuYd * r.beddingSandTonsPerCuYd;

  return {
    tier,
    baseType,
    paverAreaSqFt,
    excavatedAreaSqFt: Number(baseAreaSqFt.toFixed(1)),
    totalDigDepthIn: t.roundedDigIn,
    baseOrderCuYd: Number(baseCuYd.toFixed(2)),
    baseOrderTons: Number(baseTons.toFixed(2)),
    c33SandCuYd: Number(sandCuYd.toFixed(2)),
    c33SandTons: Number(sandTons.toFixed(2)),
  };
}

/**
 * Compute 16:9 TV screen geometry, 42" seated eye-level mounting markout,
 * VESA bracket drill height, neck tilt angle, and SMPTE 30 deg / THX 40 deg distances.
 */
export function calcTvMounting({ diagonalIn = 65, eyeHeightIn = 42, viewingDistanceFt = 8.5, vesaOffsetBelowCenterIn = 5, actualCenterHeightIn = null } = {}) {
  const r = RULES.domains.tvMountingHeight;
  const [arW, arH] = r.aspectRatio;
  const diagRatio = Math.hypot(arW, arH);
  const widthIn = diagonalIn * (arW / diagRatio);
  const heightIn = diagonalIn * (arH / diagRatio);
  const centerIn = actualCenterHeightIn ?? eyeHeightIn;
  const bottomEdgeIn = centerIn - heightIn / 2;
  const topEdgeIn = centerIn + heightIn / 2;
  const vesaCenterFromFloorIn = centerIn - vesaOffsetBelowCenterIn;

  const distIn = viewingDistanceFt * 12;
  const neckTiltDeg = (Math.atan2(centerIn - eyeHeightIn, distIn) * 180) / Math.PI;
  const fovDeg = (2 * Math.atan(widthIn / (2 * distIn)) * 180) / Math.PI;
  const smpteDistanceFt = widthIn / (2 * Math.tan((r.smpteFovDeg * Math.PI) / 360)) / 12;
  const thxDistanceFt = widthIn / (2 * Math.tan((r.thxFovDeg * Math.PI) / 360)) / 12;

  return {
    diagonalIn,
    screenWidthIn: Number(widthIn.toFixed(1)),
    screenHeightIn: Number(heightIn.toFixed(1)),
    centerFromFloorIn: Number(centerIn.toFixed(1)),
    bottomEdgeIn: Number(bottomEdgeIn.toFixed(1)),
    topEdgeIn: Number(topEdgeIn.toFixed(1)),
    vesaCenterFromFloorIn: Number(vesaCenterFromFloorIn.toFixed(1)),
    neckTiltDeg: Number(neckTiltDeg.toFixed(1)),
    withinErgonomicTilt: Math.abs(neckTiltDeg) <= r.maxComfortableTiltDeg,
    actualFovDeg: Number(fovDeg.toFixed(1)),
    smpte30DistanceFt: Number(smpteDistanceFt.toFixed(1)),
    thx40DistanceFt: Number(thxDistanceFt.toFixed(1)),
  };
}

/**
 * Validate bathroom toilet & shower clearances against IRC R307.1 legal minimums and NKBA targets.
 */
export function validateBathroomClearance({ toiletCenterlineIn = 15, toiletFrontClearIn = 21, showerWidthIn = 36, showerDepthIn = 36 } = {}) {
  const r = RULES.domains.bathroomClearances;
  return {
    ircPass:
      toiletCenterlineIn >= r.toiletCenterlineMinIn &&
      toiletFrontClearIn >= r.toiletFrontClearMinIn &&
      showerWidthIn >= r.showerInteriorMinIn[0] &&
      showerDepthIn >= r.showerInteriorMinIn[1],
    nkbaComfortPass:
      toiletCenterlineIn >= r.toiletCenterlineNkbaIn &&
      toiletFrontClearIn >= r.toiletFrontClearNkbaIn &&
      showerWidthIn >= r.showerInteriorNkbaIn[0] &&
      showerDepthIn >= r.showerInteriorNkbaIn[1],
  };
}

// Run quick verification demo when invoked directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log('=== 50-ft French Drain (12" W x 18" D, 1% slope) ===');
  console.log(calcFrenchDrainBom({ lengthFt: 50, widthIn: 12, depthIn: 18, slopePct: 1.0 }));
  console.log('\n=== 16x12 ft Paver Patio (Clay / Freeze-Thaw 6" Dense Base) ===');
  console.log(calcPaverPatioBom({ lengthFt: 16, widthFt: 12, tier: 'clayOrFreezeThaw', baseType: 'dense' }));
  console.log('\n=== 65" 4K TV (42" Eye Level vs. 69" Over-Fireplace at 8.5 ft) ===');
  console.log('Eye-Level:', calcTvMounting({ diagonalIn: 65, eyeHeightIn: 42, viewingDistanceFt: 8.5 }));
  console.log('Mantel:   ', calcTvMounting({ diagonalIn: 65, eyeHeightIn: 42, actualCenterHeightIn: 69, viewingDistanceFt: 8.5 }));
  console.log('\n=== 5x8 Bathroom Clearance Check ===');
  console.log(validateBathroomClearance({ toiletCenterlineIn: 15, toiletFrontClearIn: 29, showerWidthIn: 30, showerDepthIn: 60 }));
}
