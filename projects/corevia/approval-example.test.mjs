import assert from 'node:assert/strict';
import test from 'node:test';
import { planApprovals } from './approval-example.mjs';

test('groups a transitive relationship and keeps monthly totals separate', () => {
  const vendors = [
    { id: 'C', representative: 'Other', address: 'Same site', settlementAccount: 'B account' },
    { id: 'B', representative: 'Same owner', address: 'Same site', settlementAccount: 'B account' },
    { id: 'A', representative: 'Same owner', address: 'Same site', settlementAccount: 'A account' },
  ];
  const settlements = [
    { vendorId: 'A', month: '2026-05', amount: 600 },
    { vendorId: 'C', month: '2026-05', amount: 500 },
    { vendorId: 'B', month: '2026-06', amount: 600 },
    { vendorId: 'C', month: '2026-06', amount: 400 },
  ];
  assert.deepEqual(planApprovals(vendors, settlements, 1_000), [
    { month: '2026-05', vendors: ['A', 'B', 'C'], total: 1_100, approval: 'executive' },
    { month: '2026-06', vendors: ['A', 'B', 'C'], total: 1_000, approval: 'delegated' },
  ]);
});

test('empty values cannot join vendors and a single match is insufficient', () => {
  const vendors = [
    { id: 'A', representative: 'Same owner', address: ' ', settlementAccount: '' },
    { id: 'B', representative: 'Same owner', address: '', settlementAccount: '' },
  ];
  const settlements = vendors.map(({ id }) => ({ vendorId: id, month: '2026-05', amount: 800 }));
  assert.deepEqual(planApprovals(vendors, settlements, 1_000).map(({ vendors }) => vendors), [['A'], ['B']]);
});

test('rejects a settlement if the vendor is unknown', () => {
  assert.throws(
    () => planApprovals([], [{ vendorId: 'A', month: '2026-05', amount: 800 }], 1_000),
    /Unknown vendor/,
  );
});
