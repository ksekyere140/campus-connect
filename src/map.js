// Fixed scenery and geometry are drawn once. Only route states change on a click.
const MapView = (() => {
  const map = $('map'), list = $('routeList');
  const {places,hub,vertices} = Campus;
  const pairs = {};
  let inList = false, scale = 1, x = 0, y = 0, drag;
  const center = e => {
    const a = places[e.a], b = places[e.b];
    return [(a.x+b.x)/2,(a.y+b.y)/2 + (Math.abs(a.y-b.y)>100 ? 9 : -2)];
  };
  function draw() {
    $('ground').innerHTML = Terrain();
    $('buildings').innerHTML = vertices.map(id => {
      const {name, x, y} = places[id];
      return `<g id="place-${id}" transform="translate(${x} ${y})">
        <ellipse class="halo" rx="69" ry="47" cy="-9"/>
        <g transform="translate(0,-5)">${Buildings(id)}</g>
        <g class="connected-mark" transform="translate(45,-37)">
          <circle r="13" fill="#087458" stroke="white" stroke-width="2.5"/>
          <path d="M-5 0l3.5 4L6 -4" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
        ${id===hub ? '<rect x="-72" y="30" width="144" height="30" rx="10" fill="#0a654f" stroke="#fff" stroke-width="2.5"/>' : ''}
        <text class="place ${id===hub?'hub':''}" text-anchor="middle" y="51">${name}</text>
      </g>`;
    }).join('');
    $('lines').innerHTML = Network.edges.map(e => {
      const a = places[e.a], b = places[e.b];
      const line = `M${a.x} ${a.y}L${b.x} ${b.y}`;
      return `<g id="line-${e.id}" data-edge="${e.id}">
        <path class="case" d="${line}"/><path class="wire" d="${line}"/>
        <path class="target" d="${line}"/></g>`;
    }).join('');
    $('costs').innerHTML = Network.edges.map(e => {
      const [x,y] = center(e);
      return `<g id="cost-${e.id}" data-edge="${e.id}" transform="translate(${x} ${y})">
        <rect class="hit" x="-54" y="-25" width="108" height="50"/>
        <rect class="tag" x="-44" y="-17" width="88" height="34" rx="17"/>
        <text y="6.5" text-anchor="middle"></text>
      </g>`;
    }).join('');
    for (const e of Network.edges) {
      const nodes = [$('line-'+e.id),$('cost-'+e.id)];
      pairs[e.id] = nodes;
      for (const node of nodes) {
        const mark = on => nodes.forEach(n => n.classList.toggle('over',on));
        node.addEventListener('pointerenter',() => mark(true));
        node.addEventListener('pointerleave',() => mark(false));
        node.addEventListener('focus',() => mark(true));
        node.addEventListener('blur',() => mark(false));
      }
    }
    map.addEventListener('click',event => {
      const edge = event.target.closest('[data-edge]');
      if (edge && !drag?.moved) activateRoute(edge.dataset.edge);
    });
    map.addEventListener('keydown',event => {
      if (['Enter',' '].includes(event.key) && event.target.dataset.edge) {
        event.preventDefault();
        activateRoute(event.target.dataset.edge);
      }
    });
  }
  function render(view) {
    const {m,plan,steps} = view;
    const canEdit = m==='experiment', preview = m==='solver';
    const current = steps.at(-1)?.edge.id;
    const statuses = {};
    map.classList.toggle('preview',preview);
    vertices.forEach(id => {
      $('place-'+id).classList.toggle('online',plan.online.includes(id));
    });
    for (const e of Network.edges) {
      const [line,price] = pairs[e.id];
      const selected = plan.selected.some(s => s.id===e.id);
      const skipped = steps.some(s => !s.accepted && s.edge.id===e.id);
      const state = !e.enabled ? 'closed' : selected ? 'installed' : skipped ? 'skipped' : 'available';
      statuses[e.id] = state;
      const editable = canEdit || (!preview && e.enabled);
      for (const node of [line,price]) {
        node.setAttribute('class',`${state} ${editable?'live':''} ${current===e.id?'current':''}`);
      }
      price.setAttribute('role',editable?'button':'img');
      price.setAttribute('tabindex', editable?'0':'-1');
      if (!canEdit && editable) price.setAttribute('aria-pressed',String(selected));
      else price.removeAttribute('aria-pressed');
      price.setAttribute('aria-label',`${canEdit?'Edit ':''}${routeName(e)}, ${money(e.cost)}, ${state}`);
      price.querySelector('text').textContent = !e.enabled ? 'Closed' : money(e.cost);
      const w = e.enabled && e.cost>=10000 ? 99 : 88;
      const tag = price.querySelector('.tag');
      tag.setAttribute('x', -w/2);
      tag.setAttribute('width',w);
    }
    const legend = [['available','Available'],['installed',preview?'Accepted':'Installed']];
    if (preview) legend.push(['skipped','Skipped']);
    else if (Network.edges.some(e => !e.enabled)) legend.push(['closed','Closed']);
    $('legend').innerHTML = legend.map(([key,label])=>`<span><i class="${key}"></i>${label}</span>`).join('');
    if (inList) drawList(statuses,view);
  }
  function drawList(states,{m,steps,solution}) {
    const preview = m==='solver', edit = m==='experiment';
    const sorted = preview ? [...solution.steps.map(s => s.edge),
      ...Network.edges.filter(e => !solution.steps.some(s=>s.edge.id===e.id)).sort((a,b) => a.cost-b.cost)]
      : [...Network.edges].sort((a,b)=>a.cost-b.cost || a.id.localeCompare(b.id));
    const focused = list.contains(document.activeElement) && document.activeElement.dataset.pick;
    list.innerHTML = sorted.map(e => {
      const state = states[e.id], live = (e.enabled && !preview) || edit;
      const current = steps.at(-1)?.edge.id===e.id;
      const word = {closed:'Closed',available:preview?'Unexamined':'Add',installed:preview?'Accepted':'Installed',skipped:'Skipped'}[state];
      return `<button data-pick="${e.id}" class="row ${state} ${current?'now':''}" ${live?'':'disabled'}
        ${!preview && !edit && live?'aria-pressed="'+(state==='installed')+'"':''}>
        <span>${routeName(e)}</span><b>${money(e.cost)}</b><span>${edit?icon('edit',17):icon(state==='installed'?'check':state==='available'&&!preview?'plus':'minus',16)}${edit && e.enabled?'Edit':word}</span>
      </button>`;
    }).join('');
    if (focused) list.querySelector('[data-pick="'+focused+'"]')?.focus({preventScroll:true});
    const now = list.querySelector('.now');
    if (now) list.scrollTop = Math.max(0, now.offsetTop - list.clientHeight*.45);
    else if (preview) list.scrollTop = 0;
  }
  function fit() {
    scale = 1; x = y = 0;
    frame();
  }
  function frame() {
    const w = 1000/scale, h = 640/scale;
    x = Math.max(0,Math.min(x,1000-w));
    y = Math.max(0,Math.min(y,640-h));
    map.setAttribute('viewBox', [x,y,w,h].join(' '));
    map.classList.toggle('enlarged',scale>1);
    $('less').disabled = $('fit').disabled = scale===1;
    $('more').disabled = scale>=2.5;
  }
  function zoom(amount) {
    const old = scale;
    scale = Math.min(2.5, Math.max(1,scale+amount));
    x += 500/old - 500/scale;
    y += 320/old - 320/scale;
    frame();
  }
  function showList(flag) {
    inList = flag;
    list.hidden = !flag;
    map.style.display = flag?'none':'block';
    $('mapView').setAttribute('aria-pressed',String(!flag));
    $('listView').setAttribute('aria-pressed',String(flag));
    $('zoom').hidden = flag;
    renderAll();
  }
  function setup() {
    draw(); fit();
    $('mapView').onclick = () => showList(false);
    $('listView').onclick = () => showList(true);
    $('more').onclick = () => zoom(.5);
    $('less').onclick = () => zoom(-.5);
    $('fit').onclick = fit;
    list.onclick = event => {
      const btn = event.target.closest('[data-pick]');
      if (btn && !btn.disabled) activateRoute(btn.dataset.pick);
    };
    map.onpointerdown = ev => {
      drag = {px:ev.clientX, py:ev.clientY, x,y, moved:false};
    };
    map.onpointermove = ev => {
      if (!drag || scale===1 || !ev.buttons) return;
      const dx = ev.clientX-drag.px, dy = ev.clientY-drag.py;
      if (Math.hypot(dx,dy)>5) {drag.moved = true; map.setPointerCapture(ev.pointerId);}
      if (drag.moved) {
        const unit = 1000/map.getBoundingClientRect().width/scale;
        x = drag.x - dx*unit; y = drag.y - dy*unit;
        frame();
      }
    };
    map.onpointercancel = () => {drag=null;};
    map.onpointerup = () => {drag=null;};
  }
  return {setup,render,fit};
})();
