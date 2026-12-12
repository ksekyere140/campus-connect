// Pure graph operations. No browser, drawing or budget logic belongs here.
const Graph = (() => {
  // Arrays of components are deliberately simple to inspect for ten vertices.
  function partition(vertices) {
    let groups = vertices.map(id => [id]);
    function join(a, b) {
      const left = groups.find(group => group.includes(a));
      const right = groups.find(group => group.includes(b));
      if (!left || !right) throw Error('Edge has an unknown endpoint.');
      if (left === right) return false;
      left.push(...right);
      groups = groups.filter(group => group !== right);
      return true;
    }
    return {join, snapshot: () => groups.map(group => [...group])};
  }

  function summarize(vertices, edges) {
    const parts = partition(vertices);
    let cost = 0, cycles = 0;
    for (const edge of edges) {
      cost += edge.cost;
      if (!parts.join(edge.a, edge.b)) cycles++;
    }
    const groups = parts.snapshot();
    return {groups, cost, cycles, connected: groups.length === 1};
  }

  // Walk through the previously accepted cables to explain a skipped edge.
  function existingPath(tree, start, end) {
    const paths = [[start]], visited = new Set([start]);
    for (const path of paths) {
      const here = path.at(-1);
      if (here === end) return path;
      for (const {a,b} of tree) {
        if (a !== here && b !== here) continue;
        const next = a === here ? b : a;
        if (visited.has(next)) continue;
        visited.add(next);
        paths.push([...path,next]);
      }
    }
    return [];
  }

  function kruskal(vertices, edges) {
    const sorted = edges.filter(edge => edge.enabled !== false)
      .sort((x, y) => x.cost - y.cost || x.id.localeCompare(y.id));
    const parts = partition(vertices);
    const steps = [], tree = [];
    let cost = 0;
    for (const edge of sorted) {
      if (tree.length === vertices.length - 1) break;
      const accepted = parts.join(edge.a, edge.b);
      if (accepted) {
        tree.push(edge);
        cost += edge.cost;
      }
      const path = accepted ? [] : existingPath(tree, edge.a, edge.b);
      steps.push({edge, accepted, cost, path, groups: parts.snapshot()});
    }
    const groups = parts.snapshot();
    return {tree, cost, steps, groups, connected: groups.length === 1};
  }

  // Savings are meaningful only for two complete plans on the same graph.
  function compare(plan, optimal) {
    if (!plan.connected || !optimal.connected) return null;
    const saved = plan.cost - optimal.cost;
    const isMinimumTree = saved === 0 && plan.cycles === 0;
    return {saved, isMinimumTree, percent: plan.cost ? 100 * saved / plan.cost : 0};
  }
  return {summarize, kruskal, compare};
})();
if (typeof module !== 'undefined') module.exports = Graph;
