const test = require('node:test');
const assert = require('node:assert/strict');
const {vertices, hub, routes} = require('../src/campus.js');
const {summarize, kruskal, compare} = require('../src/graph.js');

// Independent check by reachability. Try every selection of nine edges.
function enumerate(edges) {
  let checked = 0, connected = 0, min = Infinity, winners = 0;
  const chosen = [];
  function search(from, cost) {
    const need = vertices.length - 1 - chosen.length;
    if (need > 0) {
      for (let i=from; i<=edges.length-need; i++) {
        chosen.push(edges[i]);
        search(i+1, cost+edges[i].cost);
        chosen.pop();
      }
      return;
    }
    checked++;
    const seen = new Set([hub]);
    for (const v of seen) {
      for (const e of chosen) {
        if (e.a === v) seen.add(e.b);
        if (e.b === v) seen.add(e.a);
      }
    }
    if (seen.size !== vertices.length) return;
    connected++;
    if (cost < min) { min = cost; winners = 1; }
    else if (cost === min) winners++;
  }
  search(0,0);
  return {checked, connected, min, winners};
}

test('all 92,378 nine-cable selections agree with the default minimum', () => {
  const result = enumerate(routes());
  console.log('Independent enumeration',result);
  const answer = kruskal(vertices,routes());
  console.log('Kruskal decisions',answer.steps.map(s => (s.accepted?'+':'-')+s.edge.id).join(' '));
  assert.equal(result.checked,92378);
  assert.equal(result.min,answer.cost);
  assert.equal(result.min,19500);
  assert.equal(result.winners,1);
  assert.equal(answer.tree.length,9);
  assert.equal(answer.steps[2].accepted,false);
  assert.equal(answer.steps[2].edge.id,'AD');
  assert.equal(answer.steps[2].cost,2700);
  assert.equal(answer.connected,true);
});
test('a complete 13-cable example saves $9,000', () => {
  const plan = summarize(vertices,routes().filter(e => e.cost <= 3300));
  const savings = compare(plan,kruskal(vertices,routes()));
  assert.equal(plan.cost,28500);
  assert.equal(plan.cycles,4);
  assert.equal(savings.saved,9000);
  assert.equal(savings.percent.toFixed(2),'31.58');
});
test('nine cheapest routes leave some buildings offline', () => {
  const cheapest = routes().sort((x,y) => x.cost - y.cost).slice(0,9);
  const plan = summarize(vertices,cheapest);
  assert.equal(plan.connected,false);
  assert.equal(plan.groups.length,3);
  assert.equal(plan.groups.find(group => group.includes(hub)).length,8);
});
test('closing all routes to the stadium prevents a spanning tree', () => {
  const edges = routes().map(e => ({...e,enabled:!e.id.includes('J')}));
  assert.equal(kruskal(vertices,edges).connected,false);
});
test('changing a cost changes the tree and matches fresh enumeration', () => {
  const edges = routes();
  edges.find(e => e.id === 'AE').cost = 6000;
  const answer = kruskal(vertices,edges);
  assert.equal(answer.cost,enumerate(edges).min);
  assert.equal(answer.cost,19900);
  assert(!answer.tree.some(e => e.id === 'AE'));
});
test('each skipped cable has an existing path of earlier accepted cables', () => {
  const steps = kruskal(vertices,routes()).steps;
  assert.deepEqual(steps[2].path,['A','E','D']);
  const accepted = [];
  for (const {edge,accepted:kept,path} of steps) {
    if (kept) { accepted.push(edge); continue; }
    assert.equal(path[0],edge.a);
    assert.equal(path.at(-1),edge.b);
    for(let i=1;i<path.length;i++) {
      const segment = [path[i-1],path[i]].sort().join('');
      assert(accepted.some(e => e.id === segment));
    }
  }
});
