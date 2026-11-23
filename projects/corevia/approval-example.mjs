import { pathToFileURL } from 'node:url';

const MATCH_FIELDS = ['representative', 'address', 'settlementAccount'];

function connected(left, right) {
  const matches = MATCH_FIELDS.filter((field) => {
    const value = left[field]?.trim();
    return value && value === right[field]?.trim();
  });
  return matches.length >= 2;
}

function findGroups(vendors) {
  const groupByVendor = new Map();
  for (const vendor of vendors) {
    if (groupByVendor.has(vendor.id)) continue;
    const group = [vendor.id];
    const queue = [vendor];
    groupByVendor.set(vendor.id, group);

    for (const current of queue) {
      for (const candidate of vendors) {
        if (groupByVendor.has(candidate.id) || !connected(current, candidate)) continue;
        groupByVendor.set(candidate.id, group);
        group.push(candidate.id);
        queue.push(candidate);
      }
    }
    group.sort();
  }
  return groupByVendor;
}

export function planApprovals(vendors, settlements, delegatedLimit) {
  if (!Number.isSafeInteger(delegatedLimit) || delegatedLimit < 0) {
    throw new RangeError('The delegated limit must be a non-negative integer.');
  }
  const vendorIds = new Set(vendors.map(({ id }) => id));
  if (vendorIds.size !== vendors.length) {
    throw new Error('Vendor identifiers must be unique.');
  }
  const groupByVendor = findGroups(vendors);
  const totalsByMonth = new Map();

  for (const { vendorId, month, amount } of settlements) {
    const group = groupByVendor.get(vendorId);
    if (!group) throw new Error('Unknown vendor in settlement.');
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Use a YYYY-MM month.');
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new RangeError('Settlement amounts must be non-negative integers.');
    }
    if (!totalsByMonth.has(month)) totalsByMonth.set(month, new Map());
    const monthlyTotals = totalsByMonth.get(month);
    const total = (monthlyTotals.get(group) ?? 0) + amount;
    if (!Number.isSafeInteger(total)) throw new RangeError('Monthly total exceeds safe integer range.');
    monthlyTotals.set(group, total);
  }

  const plans = [];
  for (const [month, monthlyTotals] of totalsByMonth) {
    for (const [group, total] of monthlyTotals) {
      plans.push({
        month,
        vendors: group,
        total,
        approval: total > delegatedLimit ? 'executive' : 'delegated',
      });
    }
  }
  return plans.sort((a, b) => a.month.localeCompare(b.month) || a.vendors[0].localeCompare(b.vendors[0]));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Fictional identifiers and amounts for this public example.
  const vendors = [
    { id: 'A', representative: 'Owner 1', address: 'Site North', settlementAccount: 'Mock 1' },
    { id: 'B', representative: 'Owner 1', address: 'Site North', settlementAccount: 'Mock 2' },
    { id: 'C', representative: 'Owner 2', address: 'Site North', settlementAccount: 'Mock 2' },
  ];
  const settlements = [
    { vendorId: 'A', month: '2026-05', amount: 900 },
    { vendorId: 'B', month: '2026-05', amount: 500 },
    { vendorId: 'C', month: '2026-05', amount: 400 },
    { vendorId: 'A', month: '2026-06', amount: 800 },
  ];
  console.log(JSON.stringify(planApprovals(vendors, settlements, 1_500), null, 2));
}
