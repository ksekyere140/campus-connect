const cables = Campus.routes();
const chosen = new Set();
const past = [];

function activateRoute(id) {
  past.push([...chosen]);
  if (chosen.has(id)) chosen.delete(id);
  else chosen.add(id);
  renderAll();
}

function renderAll() {
  const selected = cables.filter(cable => chosen.has(cable.id));
  const plan = checkNetwork(Campus, selected);
  const left = Campus.budget - plan.cost;
  MapView.render(plan);
  $('cost').textContent = money(plan.cost);
  $('barFill').style.width = Math.min(100, 100 * plan.cost / Campus.budget) + '%';
  $('budget').classList.toggle('over', left < 0);
  $('left').textContent = money(Math.abs(left)) + (left < 0 ? ' over budget' : ' remaining');
  $('online').textContent = plan.online.size;
  $('count').textContent = chosen.size;
  $('cycle').textContent = plan.cycle ? 'Yes' : 'No';
  $('undo').disabled = !past.length;
  $('reset').disabled = !chosen.size;
  $('message').className = 'tip';
  if (plan.success) {
    $('summary').textContent = 'You built a tree!';
    $('explain').textContent = 'All 10 buildings are connected by 9 cables. There are no cycles, and you met the budget.';
  } else if (plan.cycle) {
    $('message').classList.add('warn');
    $('summary').textContent = 'You made a cycle';
    $('explain').textContent = 'A path goes around a loop. Remove one cable in the loop and those buildings will still be connected.';
  } else if (left < 0) {
    $('message').classList.add('warn');
    $('summary').textContent = 'Over budget';
    $('explain').textContent = 'Try replacing an expensive cable with a cheaper route.';
  } else {
    $('summary').textContent = chosen.size ? 'Keep connecting' : 'Start at the Data Center';
    $('explain').textContent = chosen.size
      ? 'A check means the building has a path to the Data Center. Connect the buildings without checks.'
      : 'Select a price to add a cable. Select it again to remove it.';
  }
}

$('undo').onclick = () => {
  if (!past.length) return;
  chosen.clear();
  for (const id of past.pop()) chosen.add(id);
  renderAll();
};
$('reset').onclick = () => {
  past.push([...chosen]);
  chosen.clear();
  MapView.fit();
  renderAll();
};
$('help').onclick = () => $('modal').showModal();
$('close').onclick = () => $('modal').close();
document.querySelectorAll('[data-icon]').forEach(el => {
  el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon,19));
  if (el.getAttribute('aria-label')) el.title=el.getAttribute('aria-label');
});
MapView.setup();
renderAll();
