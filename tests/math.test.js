const assert = require('node:assert/strict');
const test = require('node:test');
const {summarize, kruskal, compare} = require('../src/graph.js');
const nodes = [...'ABCD'];
const edge = (id, cost, enabled=true) => ({id, a:id[0], b:id[1], cost, enabled});
const small = [edge('CD',8), edge('AB',1), edge('BC',2), edge('AC',3)];

test('reject a cheap cycle and keep the only cable to D', () => {
  const answer = kruskal(nodes, small);
  assert.equal(answer.cost, 11);
  assert.deepEqual(answer.steps.map(s => s.accepted), [true,true,false,true]);
  assert.deepEqual(answer.steps.map(s => s.groups.length), [3,2,2,1]);
  assert.equal(small[0].id, 'CD'); // sorting leaves the input intact
});
test('three edges alone do not prove connectivity', () => {
  const plan = summarize(nodes, small.slice(1));
  assert.equal(plan.cost, 6);
  assert.equal(plan.cycles, 1);
  assert.equal(plan.connected,false);
  assert.equal(compare(plan, kruskal(nodes, small)),null);
});
test('disabled bridge leaves a forest', () => {
  const forest = kruskal(nodes, [...small.slice(1),edge('CD',8,false)]);
  assert.equal(forest.connected,false);
  assert.equal(forest.groups.length,2);
  assert.equal(forest.cost,3);
});
test('ties use edge ID and any minimum tree scores equally', () => {
  const edges = ['CD','BC','AD','AB'].map(id => edge(id,1));
  const answer = kruskal(nodes, edges);
  assert.deepEqual(answer.tree.map(e => e.id), ['AB','AD','BC']);
  assert.equal(compare(summarize(nodes,edges.slice(0,3)), answer).saved,0);
});
test('zero-cost solution and no available routes', () => {
  const free = small.map(e => ({...e,cost:0}));
  assert.equal(compare(summarize(nodes,free),kruskal(nodes,free)).percent,0);
  assert.equal(kruskal(nodes,[]).connected,false);
  assert.equal(kruskal(['A'],[]).connected,true);
});
test('a network with a free extra cable can match cost without being a tree', () => {
  const edges = small.map(e => ({...e, cost:0}));
  const best = kruskal(nodes,edges);
  const withLoop = compare(summarize(nodes,edges),best);
  assert.equal(withLoop.saved,0);
  assert.equal(withLoop.isMinimumTree,false);
  assert.equal(compare(summarize(nodes,best.tree),best).isMinimumTree,true);
});
