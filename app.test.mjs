import assert from 'node:assert/strict';
import test from 'node:test';
import { areaAtRadius, sphericalTriangle } from './app.mjs';

test('a spherical octant has three right angles and area pi over two', () => {
  const octant = sphericalTriangle([[0, 0], [0, 90], [90, 0]]);
  for (const length of [...octant.angles, ...octant.sides]) {
    assert.ok(Math.abs(length - Math.PI / 2) < 1e-12);
  }
  assert.ok(Math.abs(octant.area - Math.PI / 2) < 1e-12);
});

test('spherical excess agrees with the solid angle in either winding', () => {
  const vertices = [[42, -37], [-31, -51], [-12, 55]];
  const normal = sphericalTriangle(vertices);
  assert.ok(Math.abs(normal.angles.reduce((sum, value) => sum + value, 0) - Math.PI - normal.area) < 1e-12);
  assert.equal(normal.area, sphericalTriangle(vertices.slice().reverse()).area);
});

test('collinear and coincident configurations have no interior angle report', () => {
  assert.equal(sphericalTriangle([[0, -60], [0, 0], [0, 60]]).angles, null);
  assert.equal(sphericalTriangle([[0, 0], [0, 0], [90, 0]]).area, null);
  assert.throws(() => sphericalTriangle([[0, 0], [100, 0], [10, 20]]), RangeError);
});

test('a tiny non-collinear triangle still has a positive area', () => {
  const model = sphericalTriangle([[0, 0], [0, .0001], [.0001, 0]]);
  assert.ok(model.area > 1e-12 && model.area < 2e-12);
  assert.equal(model.angles.length, 3);
  assert.equal(areaAtRadius(Math.PI / 2, 2), 2 * Math.PI);
  assert.throws(() => areaAtRadius(Math.PI, 0), RangeError);
});
