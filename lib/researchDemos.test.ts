import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RESEARCH_MONOGRAPHS,
  computeDelegationMetrics,
  computeHorizonDriftSeries,
  computeWorkspaceParadigm,
  evaluateEpistemicCalibration,
} from './researchDemos';

test('computeDelegationMetrics contrasts super-linear transcript overhead against bounded state-graph payload', () => {
  const transcriptEnd = computeDelegationMetrics('transcript', 3);
  const graphEnd = computeDelegationMetrics('state-graph', 3);

  assert.equal(transcriptEnd.activeStageIndex, 3);
  assert.equal(transcriptEnd.activeStage.status, 'active');
  assert.equal(transcriptEnd.stages.filter((s) => s.status === 'completed').length, 3);
  assert.ok(graphEnd.activeStage.payloadMultiple < transcriptEnd.activeStage.payloadMultiple);
  assert.ok(graphEnd.provenanceClarityPct > transcriptEnd.provenanceClarityPct);

  // Clamps out-of-range indices safely
  assert.equal(computeDelegationMetrics('state-graph', -5).activeStageIndex, 0);
  assert.equal(computeDelegationMetrics('state-graph', 99).activeStageIndex, 3);
});

test('computeHorizonDriftSeries clamps horizon steps and lowers drift when grounded checkpoints are enabled', () => {
  const unconstrained = computeHorizonDriftSeries(12, false);
  const grounded = computeHorizonDriftSeries(12, true);

  assert.equal(unconstrained.points.length, 12);
  assert.equal(unconstrained.stabilityBand, 'Silent Divergence');
  assert.equal(unconstrained.driftReductionPct, 0);
  assert.equal(unconstrained.checkpointCountReached, 0);

  assert.equal(grounded.stabilityBand, 'Bounded Stability');
  assert.ok(grounded.currentPoint.activeDrift < unconstrained.currentPoint.activeDrift);
  assert.ok(grounded.driftReductionPct >= 70);
  assert.equal(grounded.checkpointCountReached, 3);

  assert.equal(computeHorizonDriftSeries(0, true).horizonStep, 1);
  assert.equal(computeHorizonDriftSeries(99, true).horizonStep, 12);
});

test('computeWorkspaceParadigm exposes distinct structural metrics for linear chat vs artifact workspace', () => {
  const linear = computeWorkspaceParadigm('linear-chat');
  const artifact = computeWorkspaceParadigm('artifact-workspace');

  assert.equal(linear.paradigm, 'linear-chat');
  assert.equal(artifact.paradigm, 'artifact-workspace');
  assert.notEqual(linear.contextSwitches, artifact.contextSwitches);
  assert.ok(linear.principles.length >= 2);
  assert.ok(artifact.principles.length >= 2);
});

test('evaluateEpistemicCalibration shifts routing bands deterministically across strict and permissive thresholds', () => {
  const strict = evaluateEpistemicCalibration(0.2);
  const balanced = evaluateEpistemicCalibration(0.5);
  const permissive = evaluateEpistemicCalibration(0.8);

  assert.equal(strict.primaryBand, 'clarify');
  assert.equal(balanced.primaryBand, 'self-critique');
  assert.equal(permissive.primaryBand, 'autonomous');

  assert.ok(strict.estimatedErrorCatchPct > permissive.estimatedErrorCatchPct);
  assert.ok(strict.humanInterruptionPct > permissive.humanInterruptionPct);
  assert.equal(strict.autonomousCount + strict.critiqueCount + strict.clarifyCount, strict.probes.length);

  // Clamps bounds safely
  assert.equal(evaluateEpistemicCalibration(0.01).threshold, 0.15);
  assert.equal(evaluateEpistemicCalibration(0.99).threshold, 0.85);
});

test('RESEARCH_MONOGRAPHS provides 3 cohesive editorial plates with valid public image paths', () => {
  assert.equal(RESEARCH_MONOGRAPHS.length, 3);
  for (const plate of RESEARCH_MONOGRAPHS) {
    assert.ok(plate.imageSrc.startsWith('/images/research/'));
    assert.ok(plate.imageAlt.length > 20);
  }
});
