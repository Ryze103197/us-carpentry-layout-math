import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcStairStringer,
  calcZeroRipDeckDepth,
  calcBalusterSpacing,
  calcCommonRafter,
  calcSonotubeBags,
  checkTileRowEdges
} from '../src/index.mjs';

test('stair stringer 42" rise with 1" tread drops bottom cut to 6"', () => {
  const r = calcStairStringer({ totalRiseIn: 42, targetTreadDepthIn: 10.5, treadThicknessIn: 1, mountType: 'dropped' });
  assert.equal(r.numRisers, 6);
  assert.equal(r.numTreads, 5);
  assert.equal(r.unitRiseIn, 7);
  assert.equal(r.bottomRiserCutIn, 6);
});

test('zero-rip deck: 25 x 5.5" boards with 24 x 3/16" gaps finish at 142"', () => {
  assert.equal(calcZeroRipDeckDepth({ boardCount: 25, boardWidthIn: 5.5, gapIn: 0.1875 }), 142);
});

test('baluster 4-inch sphere rule: 70" span needs 13 balusters (12 gives exact 4")', () => {
  const r = calcBalusterSpacing({ clearSpanIn: 70, balusterWidthIn: 1.5, maxGapIn: 3.875 });
  assert.equal(r.count, 13);
  assert.ok(r.clearGapIn < 3.65 && r.clearGapIn > 3.55);
  assert.equal(r.passesFourInchRule, true);
});

test('common gable rafter: 20 ft span, 1.5" ridge, 6:12 pitch', () => {
  const r = calcCommonRafter({ buildingSpanIn: 240, pitchRisePer12: 6, ridgeThicknessIn: 1.5, overhangIn: 12, stockWidthIn: 7.25 });
  assert.equal(r.runIn, 119.25);
  assert.ok(Math.abs(r.mainLineLengthIn - 133.3255) < 0.01);
  assert.ok(Math.abs(r.hapIn - 6.356) < 0.02);
});

test('sonotube pooling saves 1 bag across 3 piers (12" x 42", 80 lb @ 0.60 ft3)', () => {
  const r = calcSonotubeBags({ diameterIn: 12, depthIn: 42, count: 3, bagYieldFt3: 0.60, wastePct: 0 });
  assert.equal(r.pooledBags, 14);
  assert.equal(r.perPierBagsSum, 15);
  assert.equal(r.savedBagsByPooling, 1);
});

test('tile row edge check avoids skinny sliver', () => {
  const r = checkTileRowEdges({ spanIn: 64, tileWidthIn: 6, groutIn: 0.125, centerTile: true });
  assert.equal(r.isSliverRisk, false);
  assert.ok(Math.abs(r.cutWidthIn - 4.375) < 0.05);
});
