import test from 'node:test';
import assert from 'node:assert/strict';
import { isRouteInPlanning } from '@/lib/navigation';
import {
  PORTAL_LIVE_DESTINATIONS,
  PORTAL_UPCOMING_SURFACES,
  getVerifiedPortalRoutes,
} from './portalData';

test('PORTAL_LIVE_DESTINATIONS contains 5 live flagship destinations with sequential indices', () => {
  assert.equal(PORTAL_LIVE_DESTINATIONS.length, 5);
  PORTAL_LIVE_DESTINATIONS.forEach((item, idx) => {
    assert.equal(item.index, String(idx + 1).padStart(2, '0'));
    assert.equal(
      isRouteInPlanning(item.href),
      false,
      `Expected live portal destination ${item.href} not to be gated as In Planning`
    );
  });
});

test('PORTAL_UPCOMING_SURFACES strictly contains routes gated as In Planning', () => {
  assert.equal(PORTAL_UPCOMING_SURFACES.length, 5);
  for (const surface of PORTAL_UPCOMING_SURFACES) {
    assert.equal(
      isRouteInPlanning(surface.href),
      true,
      `Expected upcoming surface ${surface.href} to be classified as In Planning`
    );
  }
});

test('getVerifiedPortalRoutes partitions live and upcoming routes without loss', () => {
  const { live, upcoming } = getVerifiedPortalRoutes();
  assert.equal(live.length, PORTAL_LIVE_DESTINATIONS.length);
  assert.equal(upcoming.length, PORTAL_UPCOMING_SURFACES.length);
});
