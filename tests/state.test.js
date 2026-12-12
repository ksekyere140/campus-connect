const test = require('node:test');
const assert = require('node:assert/strict');
global.Graph = require('../src/graph.js');
global.Campus = require('../src/campus.js');
const net = require('../src/state.js');
test('a separate pair is offline until joined to the hub', () => {
  net.toggle('AD');
  assert.equal(net.summary().online.length,1);
  net.toggle('AE');
  assert.equal(net.summary().online.length,3);
  net.clear();
  net.undo();
  assert.equal(net.summary().cost,2800);
  net.undo();
  assert.equal(net.summary().cost,1600);
});
test('closing a selected route also removes it from the manual plan', () => {
  net.toggle('AE');
  net.edit('AE',3000,false);
  net.undo();
  assert.equal(net.summary().cost,1600);
  assert.equal(net.summary().online.length,1);
  assert(!net.solve().tree.find(e=>e.id==='AE'));
  net.restore();
  assert.equal(net.solve().cost,19500);
});
test('price validation, updated totals and budget independence', () => {
  net.example();
  assert.equal(net.edit('AE',-4,true),false);
  assert.equal(net.edit('AE',1.75,true),false);
  assert.equal(net.setBudget(10000), true);
  assert.equal(net.summary().remaining, -18500);
  assert.equal(net.solve().cost,19500);
  assert.equal(net.edit('AE',6000,true),true);
  assert.equal(net.summary().cost,33300);
  assert.equal(net.solve().cost,19900);
  net.restore();
  assert.equal(net.summary().remaining,1500);
});
