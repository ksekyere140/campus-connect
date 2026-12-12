const $ = id => document.getElementById(id);
const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const money = value => dollars.format(value===0?0:value);
const routeName = e => Campus.places[e.a].name+' – '+Campus.places[e.b].name;
