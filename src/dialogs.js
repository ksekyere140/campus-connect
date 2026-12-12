const modal = $('modal');
function dialog(title, body, controls='', wide=false) {
  stop();
  modal.classList.toggle('wide',wide);
  modal.innerHTML = `<div class="dialogTop">
    <h2 id="dialogTitle">${title}</h2>
    <button aria-label="Close" id="close">${icon('close',23)}</button>
  </div><div class="dialogBody">${body}</div>
  ${controls?'<div class="dialogButtons">'+controls+'</div>':''}`;
  if (!modal.open) modal.showModal();
  $('close').focus();
  modal.scrollTop=0;
}
function guide() {
  dialog('How Campus Connect works',`
    <p class="lead">You’re planning fiber for a fictional campus. Pay for each cable once. Every building needs a path to the Data Center, and a path may pass through other buildings.</p>
    <div class="guide">
      <section>${icon('trophy',23)}<div><b>Build your network</b>
        <p>Click a route or its price to add or remove a cable. A check marks an online building. The Data Center starts online. You win when all 10 are online within budget.</p></div></section>
      <section>${icon('solver',23)}<div><b>Check the minimum</b>
        <p>Compare your total with Kruskal’s result. Step through the routes in order of price. Green connects two groups. Red skips a cycle. Your own design stays intact.</p></div></section>
      <section>${icon('experiment',23)}<div><b>Change an assumption</b>
        <p>In Experiment, edit a price, close a route or change the budget. Try raising Library – Data Center to $6,000, then run the solver again.</p></div></section>
    </div>
    <details><summary>Why does Kruskal’s algorithm work?</summary>
      <p>Buildings are vertices. Cable routes are undirected edges. Prices are weights. A spanning tree connects every vertex with no cycles. Starting with 10 groups, each accepted cable removes one group, so a tree has 10 − 1 = 9 cables.</p>
      <p>For a proof, assume a cheapest tree contains every cable accepted so far. The next accepted cable joins two groups. If it is missing from this tree, add it to form a cycle. That cycle must contain another cable leaving the first group. That other cable cannot be cheaper, since Kruskal accepts the cheapest available connection between groups.</p>
      <p>Remove that other cable. The tree stays connected, keeps every earlier choice and costs no more. Repeating this exchange shows that all nine choices together give a minimum spanning tree. Equal prices can allow several correct trees.</p>
    </details>
    <details><summary>What does the model leave out?</summary>
      <p>Every route works in both directions. Each price is a one-time installation cost. Capacity, reliability and backup links are outside the problem. A tree has only one path between two buildings, so a single break can disconnect part of it.</p>
      <p>The terrain is illustrative. Only priced routes count. This session resets when the page reloads. On small screens, try List or zoom in and drag the map.</p>
    </details>`,button('sample','Load example','map')+button('dismiss','Got it',null,'primary'),true);
}
function confirmSample() {
  dialog('Load the example?',`<p>This replaces your design and any edits with a connected 13-cable plan at the original prices. You can compare it with the cheapest tree.</p>`,
    button('dismiss','Cancel')+button('loadSample','Load example',null,'primary'));
}
function results() {
  const user = Network.summary(), optimal = Network.solve();
  if (!optimal.connected) {
    const groups = optimal.groups.map(group=>group.map(id=>Campus.places[id].name).join(', '));
    dialog('No spanning tree exists',`<p>Even with every open cable installed, the campus splits into ${groups.length} groups.</p>
      <ul class="groupList">${groups.map(g=>'<li>'+g+'</li>').join('')}</ul>
      <p>The solver found a minimum spanning forest. Its cost is not the price of a connected campus. Reopen a route between separate groups and try again.</p>`,
      button('dismiss','Close')+button('goEdit','Edit routes','experiment','primary'));
    return;
  }
  const saved = Graph.compare(user,optimal);
  const budget = Network.budget;
  const needs = Campus.vertices.filter(id=>!user.online.includes(id)).map(id=>Campus.places[id].name);
  const row = (name,a,b)=>`<tr><th scope="row">${name}</th><td>${a}</td><td>${b}</td></tr>`;
  const title = !saved?'Your network is incomplete':saved.isMinimumTree?'You found a minimum tree!':saved.saved===0?'You matched the minimum cost!':user.remaining<0?'Your plan is over budget':'Campus connected!';
  const change = saved ? tip(saved.saved===0?'Minimum cost matched':money(saved.saved)+' in potential savings',
    saved.isMinimumTree?'Your plan is connected, has no cycles and costs the minimum.':saved.saved===0?'Your plan includes a cycle. Remove a free cable from the cycle to get closer to a tree without changing the cost.':'The minimum tree costs '+saved.percent.toFixed(2)+'% less than your plan. Savings = '+money(saved.saved)+' ÷ '+money(user.cost)+' × 100.',
    saved.saved===0?'trophy':'compare','success') :
    tip(needs.length+' building'+(needs.length>1?'s':'')+' offline',needs.join(', ')+'. Savings require two connected plans.','info','warn');
  const short = optimal.cost-budget;
  dialog(title,`<p>The minimum spanning tree connects all 10 buildings with nine cables.</p>
    <table><thead><tr><th scope="col">Measure</th><th scope="col">Your plan</th><th scope="col">Minimum</th></tr></thead><tbody>
      ${row('Buildings online',user.online.length+' / 10','10 / 10')}
      ${row('Cables',user.selected.length,optimal.tree.length)}
      ${row('Total cost',money(user.cost),money(optimal.cost))}
      ${row('Budget left',money(user.remaining),money(-short))}
    </tbody></table>
    ${change}
    ${short>0?'<p class="caution">No plan meets this budget. The cheapest one needs '+money(short)+' more.</p>':''}`,
    button('return','Keep designing')+button('watch','Show the steps','play','primary'),true);
}
function editor(id) {
  const e = id ? Network.route(id) : null;
  const value = e ? e.cost : Network.budget;
  const selected = e && Network.summary().selected.includes(e);
  const max = e?99999:9999999;
  dialog(e?routeName(e):'Edit budget',`
    <div id="editor">
      <label for="price">${e?'Installation cost':'Total budget'} in dollars</label>
      <input id="price" type="number" inputmode="numeric" min="0" max="${max}" step="1" required value="${value}">
      <p class="hint">Enter a whole dollar amount from $0 to ${money(max)}.</p>
      ${e?`<label class="checkbox"><input id="openRoute" type="checkbox" ${e.enabled?'checked':''}>Route available</label>
        <p class="hint">${selected?'Closing this route removes it from your design.':'Closed routes are unavailable in both the challenge and solver.'}</p>`:''}
      <div class="dialogButtons">${button('dismiss','Cancel') }<button class="primary" type="button" id="saveEdit">Save changes</button></div>
    </div>`);
  $('price').focus(); $('price').select();
  $('price').onkeydown = event => {
    if (event.key==='Enter') {
      event.preventDefault();
      $('saveEdit').click();
    }
  };
  $('saveEdit').onclick = () => {
    if (!$('price').reportValidity()) return;
    const cost = $('price').valueAsNumber;
    const ok = e ? Network.edit(e.id,cost,$('openRoute').checked) : Network.setBudget(cost);
    if (!ok) return;
    modal.close();
    step=0;
    renderAll();
  };
}
modal.onclick = event => {
  if (event.target===modal) {
    const b = modal.getBoundingClientRect();
    if (event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) modal.close();
  }
};
