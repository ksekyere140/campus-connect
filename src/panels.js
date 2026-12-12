// HTML for the three sidebar views. All numbers come from the graph state.
function button(id, label, glyph, style='outline', disabled=false) {
  return `<button id="${id}" class="${style}" ${disabled?'disabled':''}>${glyph?icon(glyph,19):''}${label}</button>`;
}
function tip(title, text, symbol='bulb', tone='') {
  return `<div class="tip ${tone}">${icon(symbol,22)}<div><b>${title}</b><p>${text}</p></div></div>`;
}
function stat(symbol,label,value) {
  return `<div class="stat"><span class="tile ${symbol}">${icon(symbol,19)}</span>${label}<strong>${value}</strong></div>`;
}
function stats(plan, solver=false) {
  return `<div class="stats">
    ${stat('buildings','Buildings online',plan.online.length+' <small>/ 10</small>')}
    ${stat('cable',solver?'Cables accepted':'Cables installed',plan.selected.length)}
    ${stat('groups','Separate groups',plan.groups.length)}
  </div>`;
}
function challengeTip(plan,solution) {
  const edge = Network.route(Network.latest);
  if (!solution.connected) return tip('No complete route','Reopen routes in Experiment to make all 10 buildings reachable.','warning','warn');
  if (solution.cost>Network.budget) return tip('Budget too low','Even the cheapest network exceeds this budget. Try changing costs in Experiment.','warning','warn');
  if (plan.connected && plan.remaining>=0) {
    return tip('All 10 buildings are online','You met the budget. Compare your cost with the minimum to see whether you can save more.','trophy','success');
  }
  if (plan.remaining<0) return tip('Over budget','Try a cheaper connection or remove a cable that forms a cycle.','warning','warn');
  if (plan.cycles) return tip('Cycle detected','Two buildings have more than one path between them. One cable in the loop can be removed.','info','warn');
  if (edge && plan.selected.includes(edge) && !plan.online.includes(edge.a)) {
    return tip('A separate group','This cable joins buildings that still need a path to the Data Center. Connect their group to bring them online.','groups');
  }
  if (plan.selected.length) return tip('Keep joining groups','Each cable between separate groups reduces the group count by one. Aim for one group with nine cables.');
  if (window.matchMedia('(max-width:670px)').matches) return tip('Start at the Data Center','Use List or zoom in and drag the map. Tap a price to add or remove a cable.');
  return tip('Start at the Data Center','Select a price to install a cable. Select it again to remove it.');
}
function challengePanel({plan,solution}) {
  const percent = Network.budget ? Math.min(100,100*plan.cost/Network.budget) : (plan.cost?100:0);
  const over = plan.remaining<0;
  return `<div><h2>Your network</h2>
    <div class="budget ${over?'over':''}">
      <p>Total cost</p>
      <div class="amount">${money(plan.cost)} <span>/ ${money(Network.budget)}</span></div>
      <div class="progress"><div style="width:${percent}%"></div></div>
      <p class="remaining">${money(Math.abs(plan.remaining))} ${over?'over budget':'remaining'}</p>
    </div></div>
    ${stats(plan)}
    <div class="bottom">${challengeTip(plan,solution)}
    ${button('compare','Compare with Kruskal','compare','primary')}</div>`;
}
function solverTip(view) {
  const {steps,solution,plan} = view;
  const last = steps.at(-1);
  if (!last) return solution.steps.length
    ? tip('Start with 10 groups','Consider the cheapest open route first. Accept it only when it joins two different groups.','solver')
    : tip('No routes available','Open at least one route in Experiment.','warning','warn');
  const name = routeName(last.edge);
  const cost = money(last.edge.cost);
  if (steps.length===solution.steps.length && !solution.connected) {
    return tip('No spanning tree','All open routes have been checked. The remaining '+plan.groups.length+' groups have no cable between them.','warning','warn');
  }
  if (last.accepted) return tip('Accepted · '+cost, name+' joins two groups. '+(plan.connected?'All buildings now share one network.':'The total is '+money(plan.cost)+'.'),'check','success');
  const path = last.path.map(id=>Campus.places[id].name).join(' → ');
  return tip('Skipped · '+cost, 'A path already exists. '+path+'. This cable would create a cycle.','close','reject');
}
function solverPanel(view) {
  const {steps,plan,solution} = view;
  const count = steps.length, total = solution.steps.length;
  const done = total===count;
  const verdict = done ? (solution.connected?'Minimum cost':'Forest cost') : 'Running cost';
  return `<div>
    <div class="pair"><h2>Kruskal’s algorithm</h2></div>
    <div class="steptext"><span>Step ${count} of ${total}</span><strong>${verdict} · ${money(plan.cost)}</strong></div>
    <div class="steps">${solution.steps.map((s,i)=>`<i class="${i<count?(s.accepted?'yes':'no'):''}"></i>`).join('')}</div>
    </div>
    ${stats(plan,true)}
    ${solverTip(view)}
    <div class="bottom">
      <div class="trio">
        ${button('previous','Back','back','outline',count===0)}
        ${button('play',timer?'Pause':done?'Replay':'Play',timer?'pause':done?'reset':'play','outline',total===0)}
        ${button('next','Next','next','outline',done)}
      </div>
      ${button(done?'compare':'finish',done?(solution.connected?'Compare costs':'Why no tree?'):'Show final result',done?'compare':'solver','primary')}
    </div>`;
}
function experimentPanel({solution}) {
  const edits = Network.changed().length;
  const closed = Network.edges.filter(e=>!e.enabled).length;
  const delta = Network.budget-solution.cost;
  const status = !solution.connected ? 'No spanning tree' : money(solution.cost);
  return `<div>
    <h2>Experiment</h2>
    <div class="budget"><p>Minimum cost</p>
      <div class="amount ${!solution.connected?'invalid':''}">${status}</div>
      <p class="remaining ${delta<0||!solution.connected?'caution':''}">${solution.connected?money(Math.abs(delta))+(delta<0?' over budget':' left after installation') : solution.groups.length+' groups cannot be joined'}</p>
    </div></div>
    <div class="stats">
      ${stat('cable','Open routes',(19-closed)+' <small>/ 19</small>')}
      ${stat('edit','Modified routes',edits)}
      <button id="budgetEdit" class="stat">${icon('sliders')} Budget <strong>${money(Network.budget)}</strong>${icon('edit',16)}</button>
    </div>
    <div class="bottom">
    ${solution.connected ? tip('Change the network','Select a price to edit a route or close it. Changes apply to every mode until you restore defaults.','experiment') :
      tip('Campus disconnected','Some buildings have no path to the Data Center. Open a route between separated groups.','warning','warn')}
    ${button('runEdited','Run Kruskal’s solver','solver','primary')}</div>`;
}
