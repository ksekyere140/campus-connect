let mode = 'challenge', step = 0, timer = null;
function stop() {
  if (timer!==null) {
    clearInterval(timer);
    timer = null;
    renderAll();
  }
}
function navigate(next) {
  stop();
  if (modal.open) modal.close();
  mode = next;
  step = 0;
  MapView.fit();
  renderAll();
}
function activateRoute(id) {
  if (mode==='solver') return;
  if (mode==='experiment') {editor(id); return;}
  Network.toggle(id);
  renderAll();
}
function advance() {
  const length = Network.solve().steps.length;
  step = Math.min(length,step+1);
  if (step===length) stop();
  renderAll();
}
function autoplay() {
  if (timer) {stop();return;}
  const total = Network.solve().steps.length;
  if (step===total) step=0;
  if (!total) return;
  timer = setInterval(advance,1900);
  advance();
}
function renderAll() {
  const solution = Network.solve();
  const steps = mode==='solver'?solution.steps.slice(0,step):[];
  const plan = mode==='solver'?Network.summary(steps.filter(s=>s.accepted).map(s=>s.edge)):Network.summary();
  const view = {m:mode, plan, solution, steps};
  const title = {challenge:'Connect the campus',solver:'Kruskal’s solver',experiment:'Experiment with routes'};
  const intro = {
    challenge:`Link all 10 buildings to the Data Center at the lowest cost within a <b>${money(Network.budget)}</b> budget.`,
    solver:'Watch the cheapest routes join separate groups, one cable at a time.',
    experiment:'Select a price to edit a cable or close a route. The minimum updates after each change.'
  };
  document.querySelectorAll('nav button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.mode===mode)));
  $('title').textContent=title[mode];
  $('intro').innerHTML=intro[mode];
  const focused = document.activeElement?.id;
  if (mode==='challenge') {
    $('actions').innerHTML=button('undo','Undo','undo','outline',!Network.canUndo)
      +button('reset','Reset','reset','outline',!plan.selected.length);
    $('panel').innerHTML=challengePanel(view);
  } else if (mode==='solver') {
    $('actions').innerHTML=button('startOver','Restart','reset','outline',!step && !timer);
    $('panel').innerHTML=solverPanel(view);
  } else {
    $('actions').innerHTML=button('restore','Restore defaults','reset','outline',Network.changed().length===0 && Network.budget===Campus.budget);
    $('panel').innerHTML=experimentPanel(view);
  }
  for (const btn of $('actions').querySelectorAll('button')) {
    btn.setAttribute('aria-label',btn.textContent);
    btn.title=btn.textContent;
  }
  MapView.render(view);
  if (focused && $(focused) && document.activeElement===document.body) $(focused).focus({preventScroll:true});
  const last = steps.at(-1);
  $('announce').textContent = (last?`Step ${step}. ${routeName(last.edge)} ${last.accepted?'accepted':'skipped'}. `:'')
    +`${plan.online.length} building${plan.online.length===1?"":"s"} online. ${plan.selected.length} cable${plan.selected.length===1?"":"s"}. ${money(plan.cost)}.`;
}
const handlers = {
  help:guide, close:()=>modal.close(), dismiss:()=>modal.close(),
  undo:()=>{Network.undo();renderAll();}, reset:()=>{Network.clear();renderAll();},
  compare:results, sample:confirmSample,
  loadSample:()=>{Network.example();navigate('challenge');},
  watch:()=>{navigate('solver');autoplay();},
  return:()=>navigate('challenge'), goEdit:()=>navigate('experiment'),
  previous:()=>{stop();step=Math.max(0,step-1);renderAll();},
  next:()=>{stop();advance();}, play:autoplay,
  finish:()=>{stop();step=Network.solve().steps.length;renderAll();},
  startOver:()=>navigate('solver'),
  budgetEdit:()=>editor(null),
  runEdited:()=>{navigate('solver');autoplay();},
  restore:()=>{Network.restore();renderAll();}
};
document.addEventListener('click',event=>{
  const btn=event.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.mode && mode!==btn.dataset.mode) navigate(btn.dataset.mode);
  else if (Object.hasOwn(handlers,btn.id)) handlers[btn.id]();
});
document.querySelectorAll('[data-icon]').forEach(btn=>{
  btn.insertAdjacentHTML('afterbegin',icon(btn.dataset.icon,19));
  if (btn.getAttribute('aria-label')) btn.title=btn.getAttribute('aria-label');
});
MapView.setup();
renderAll();
