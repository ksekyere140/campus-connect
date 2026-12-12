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
    $('lines').innerHTML = cables.map(e => {
      const a = places[e.a], b = places[e.b];
      const line = `M${a.x} ${a.y}L${b.x} ${b.y}`;
      return `<g id="line-${e.id}" data-edge="${e.id}">
        <path class="case" d="${line}"/><path class="wire" d="${line}"/>
        <path class="target" d="${line}"/></g>`;
    }).join('');
    $('costs').innerHTML = cables.map(e => {
      const [x,y] = center(e);
      return `<g id="cost-${e.id}" data-edge="${e.id}" transform="translate(${x} ${y})">
        <rect class="hit" x="-54" y="-25" width="108" height="50"/>
        <rect class="tag" x="-44" y="-17" width="88" height="34" rx="17"/>
        <text y="6.5" text-anchor="middle"></text>
      </g>`;
    }).join('');
    for (const e of cables) {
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
  function render(plan) {
    for (const id of vertices) {
      $('place-'+id).classList.toggle('online',plan.online.has(id));
    }
    for (const cable of cables) {
      const [line,price] = pairs[cable.id];
      const installed = chosen.has(cable.id);
      const state = installed ? 'installed' : 'available';
      for (const node of [line,price]) node.setAttribute('class',state+' live');
      price.setAttribute('role','button');
      price.setAttribute('tabindex','0');
      price.setAttribute('aria-pressed',String(installed));
      price.setAttribute('aria-label',routeName(cable)+', '+money(cable.cost));
      price.querySelector('text').textContent = money(cable.cost);
    }
    if (inList) {
      const focused = document.activeElement?.dataset.pick;
      list.innerHTML = cables.map(cable => {
        const installed = chosen.has(cable.id);
        return `<button class="row ${installed?'installed':''}" data-pick="${cable.id}" aria-pressed="${installed}">
          <span>${routeName(cable)}</span><b>${money(cable.cost)}</b><span>${installed?'Remove':'Add'}</span>
        </button>`;
      }).join('');
      if (focused) list.querySelector('[data-pick="'+focused+'"]')?.focus({preventScroll:true});
    }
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
