// Deterministic US residential construction & layout geometry functions (inches unless noted).
// Reference estimates only — always verify local adopted building codes (AHJ) before cutting.

/**
 * Stair stringer rise/run with bottom tread thickness drop (IRC R311.7.5 screening).
 */
export function calcStairStringer({
  totalRiseIn,
  targetTreadDepthIn = 10.5,
  treadThicknessIn = 1,
  stringerWidthIn = 11.25,
  mountType = 'dropped'
}) {
  let numRisers = Math.max(2, Math.round(totalRiseIn / 7.25));
  let unitRiseIn = totalRiseIn / numRisers;
  if (unitRiseIn < 4 || unitRiseIn > 7.75) {
    numRisers = Math.max(2, Math.ceil(totalRiseIn / 7.75));
    unitRiseIn = totalRiseIn / numRisers;
  }
  const numTreads = mountType === 'dropped' ? numRisers - 1 : numRisers;
  const bottomRiserCutIn = unitRiseIn - treadThicknessIn;
  const totalRunIn = numTreads * targetTreadDepthIn;
  const hypotenuse = Math.hypot(unitRiseIn, targetTreadDepthIn);
  const notchDepthIn = (unitRiseIn * targetTreadDepthIn) / hypotenuse;
  const remainingThroatIn = stringerWidthIn - notchDepthIn;
  return { numRisers, numTreads, unitRiseIn, bottomRiserCutIn, totalRunIn, remainingThroatIn };
}

/**
 * Zero-rip deck field depth solver given full milled board width, gap, and row count.
 */
export function calcZeroRipDeckDepth({ boardCount, boardWidthIn = 5.5, gapIn = 0.1875 }) {
  return boardCount * boardWidthIn + (boardCount - 1) * gapIn;
}

/**
 * Equal-gap baluster spacing against IRC R312.1.3 4-inch sphere rule.
 */
export function calcBalusterSpacing({ clearSpanIn, balusterWidthIn = 1.5, maxGapIn = 3.875 }) {
  let count = 1;
  while (true) {
    const clearGapIn = (clearSpanIn - count * balusterWidthIn) / (count + 1);
    if (clearGapIn <= maxGapIn) {
      return { count, clearGapIn, passesFourInchRule: clearGapIn < 4 };
    }
    count += 1;
  }
}

/**
 * Common gable or shed roof rafter length and birdsmouth HAP (height above plate).
 */
export function calcCommonRafter({
  buildingSpanIn,
  pitchRisePer12,
  ridgeThicknessIn = 1.5,
  overhangIn = 12,
  stockWidthIn = 7.25,
  seatCutIn = 3.5,
  roofType = 'gable'
}) {
  const slope = pitchRisePer12 / 12;
  const slopeFactor = Math.hypot(12, pitchRisePer12) / 12;
  const runIn = roofType === 'gable' ? (buildingSpanIn - ridgeThicknessIn) / 2 : buildingSpanIn - ridgeThicknessIn;
  const riseIn = runIn * slope;
  const mainLineLengthIn = runIn * slopeFactor;
  const totalLengthIn = (runIn + overhangIn) * slopeFactor;
  const plumbCutIn = seatCutIn * slope;
  const notchDepthIn = plumbCutIn / slopeFactor;
  const hapIn = stockWidthIn * slopeFactor - plumbCutIn;
  return { runIn, riseIn, slopeFactor, mainLineLengthIn, totalLengthIn, notchDepthIn, hapIn };
}

/**
 * Sonotube round concrete pier volume & bag comparison:
 * Shows why pooling total volume across piers differs from rounding up per pier.
 */
export function calcSonotubeBags({ diameterIn, depthIn, count = 1, bagYieldFt3 = 0.60, wastePct = 0 }) {
  const singleFt3 = Math.PI * Math.pow(diameterIn / 2, 2) * depthIn / 1728;
  const pooledFt3 = singleFt3 * count * (1 + wastePct / 100);
  const pooledBags = Math.ceil(pooledFt3 / bagYieldFt3);
  const perPierBagsSum = Math.ceil((singleFt3 * (1 + wastePct / 100)) / bagYieldFt3) * count;
  return { singleFt3, pooledFt3, pooledBags, perPierBagsSum, savedBagsByPooling: perPierBagsSum - pooledBags };
}

/**
 * Large-format tile sliver & ANSI A108.02 offset check.
 */
export function checkTileRowEdges({ spanIn, tileWidthIn, groutIn = 0.125, centerTile = true }) {
  const pitch = tileWidthIn + groutIn;
  const sliverThresholdIn = Math.min(2, 0.35 * tileWidthIn);
  let cutWidthIn;
  if (centerTile) {
    const rem = ((spanIn - tileWidthIn) / 2) % pitch;
    cutWidthIn = rem <= groutIn ? tileWidthIn : rem - groutIn;
  } else {
    const rem = (spanIn - groutIn) % pitch;
    cutWidthIn = rem <= groutIn ? tileWidthIn : rem - groutIn;
  }
  return { cutWidthIn, sliverThresholdIn, isSliverRisk: cutWidthIn < sliverThresholdIn };
}
