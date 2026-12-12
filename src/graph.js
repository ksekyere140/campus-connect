// Follow the cables from one building. A cable works in both directions.
function reachable(start, cables) {
  const reached = new Set([start]);
  for (const building of reached) {
    // The loop also visits any new buildings added to the set.
    for (const cable of cables) {
      if (building === cable.a) reached.add(cable.b);
      if (building === cable.b) reached.add(cable.a);
    }
  }
  return reached;
}

function checkNetwork(campus, selected) {
  const installed = [];
  let cycle = false;
  let cost = 0;
  for (const cable of selected) {
    // If a path already exists, the new cable closes a loop.
    if (reachable(cable.a, installed).has(cable.b)) cycle = true;
    installed.push(cable);
    cost += cable.cost;
  }

  const online = reachable(campus.hub, installed);
  const connected = online.size === campus.vertices.length;
  const tree = connected && !cycle;
  const success = tree && cost <= campus.budget;
  return { online, connected, cycle, tree, cost, success };
}
if (typeof module !== 'undefined') module.exports = checkNetwork;
