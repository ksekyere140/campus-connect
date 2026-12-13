const test = require('node:test');
const assert = require('node:assert/strict');
const checkNetwork = require('../src/graph.js');
const campus = require('../src/campus.js');
const plan = ids => checkNetwork(campus, ids.split(' ').filter(Boolean).map(id =>
  campus.routes().find(cable => cable.id === id)));

test('only buildings with a path to the Data Center are online', () => {
  assert.equal(plan('AD').online.size, 1);
  assert.equal(plan('AD AE').online.size, 3);
});
test('closing the triangle adds cost and a cycle', () => {
  const open = plan('AE DE'), loop = plan('AE DE AD');
  assert.equal(open.cycle, false);
  assert.equal(loop.cycle, true);
  assert.equal(loop.online.size, open.online.size);
  assert.equal(loop.cost - open.cost, 1600);
});
test('nine cables can leave the stadium isolated', () => {
  const result = plan('AE DE EF BF BC FG EH HI AD');
  assert.equal(result.online.size,9);
  assert.equal(result.success,false);
});
test('a connected tree within budget wins', () => {
  const result = plan('AE DE EF BF BC FG EH HI IJ');
  assert.equal(result.cost,19500);
  assert.equal(result.success,true);
});
test('a connected network with a cycle fails', () => {
  const result = plan('AE DE EF BF BC FG EH HI IJ AD');
  assert.equal(result.connected,true);
  assert.equal(result.success,false);
});
test('a tree can exceed the budget', () => {
  const result = plan('AB BC CG GJ FJ FI EI HI DH');
  assert.equal(result.tree,true);
  assert.equal(result.cost>campus.budget,true);
  assert.equal(result.success,false);
});

// The four rows in the verification table, including the starting building.
const cases = [
  ['three Data Center cables', 'AE DE EF', 4400, 'ADEF', false],
  ['Library to Arts Center closes the loop', 'AE DE EF AD', 6000, 'ADEF', true],
  ['no cables', '', 0, 'E', false],
  ['all cables', campus.routes().map(c => c.id).join(' '), 52700, 'ABCDEFGHIJ', true]
];
for (const [name, ids, cost, online, cycle] of cases) {
  test('verification: ' + name, () => {
    const result = plan(ids);
    assert.equal(result.cost, cost);
    assert.deepEqual(result.online, new Set(online));
    assert.equal(result.cycle, cycle);
    assert.equal(result.success, false);
  });
}
