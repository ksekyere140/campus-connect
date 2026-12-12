// Manual choices, experiment edits and the solver's replay are independent.
const Network = (() => {
  let edges = Campus.routes(), chosen = new Set(), history = [];
  let budget = Campus.budget, latest = null;
  const {vertices, hub} = Campus;
  function active() {
    return edges.filter(e => e.enabled && chosen.has(e.id));
  }
  function summary(selected=active()) {
    const result = Graph.summarize(vertices,selected);
    const online = result.groups.find(group => group.includes(hub));
    return {...result, online, selected, remaining:budget-result.cost};
  }
  function route(id) {
    return edges.find(e => e.id === id);
  }
  function toggle(id) {
    if (!route(id)?.enabled) return;
    history.push([...chosen]);
    if (chosen.has(id)) chosen.delete(id);
    else chosen.add(id);
    latest = id;
  }
  function undo() {
    if (!history.length) return;
    chosen = new Set(history.pop());
    latest = null;
  }
  function clear() {
    if (chosen.size) history.push([...chosen]);
    chosen.clear();
    latest = null;
  }
  function edit(id,cost,enabled) {
    const edge = route(id);
    if (!edge || !Number.isInteger(cost) || cost < 0 || cost > 99999) return false;
    if (edge.cost === cost && edge.enabled === enabled) return true;
    edge.cost = cost;
    edge.enabled = enabled;
    if (!enabled) chosen.delete(id);
    history = [];
    latest = null;
    return true;
  }
  function setBudget(value) {
    if (!Number.isInteger(value) || value < 0 || value > 9999999) return false;
    budget = value;
    return true;
  }
  function restore() {
    edges = Campus.routes();
    budget = Campus.budget;
    history = [];
    latest = null;
  }
  function example() {
    restore();
    chosen = new Set(edges.filter(e => e.cost <= 3300).map(e => e.id));
  }
  function changed() {
    const original = Campus.routes();
    return edges.filter((e,i) => !e.enabled || e.cost !== original[i].cost);
  }
  return {
    summary, toggle, undo, clear, route, edit, setBudget, restore, example, changed,
    solve: () => Graph.kruskal(vertices,edges),
    get edges() { return edges; },
    get budget() { return budget; },
    get canUndo() { return history.length > 0; },
    get latest() { return latest; }
  };
})();
if (typeof module !== 'undefined') module.exports = Network;
