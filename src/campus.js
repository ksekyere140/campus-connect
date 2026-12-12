// The letter codes stay fixed when a player changes a cost or closes a route.
const Campus = (() => {
  const places = {
    A: {name:'Library',        x:188, y:102},
    B: {name:'Science Hall',   x:493, y:96},
    C: {name:'Residence Hall', x:805, y:110},
    D: {name:'Arts Center',    x:92,  y:310},
    E: {name:'Data Center',    x:359, y:307},
    F: {name:'Student Union',  x:646, y:317},
    G: {name:'Gym',            x:907, y:305},
    H: {name:'Music Hall',     x:199, y:521},
    I: {name:'Engineering',    x:500, y:533},
    J: {name:'Stadium',        x:794, y:524}
  };
  const prices = {
    AB:3800, BC:2000,
    AD:1600, AE:1200, BE:2500, BF:2400, CF:2700, CG:4100,
    DE:1500, EF:1700, FG:2300,
    DH:2200, EH:2100, EI:3600, FI:3900, FJ:4200, GJ:4600,
    HI:3000, IJ:3300
  };
  function routes() {
    return Object.entries(prices).map(([id,cost]) =>
      ({id, a:id[0], b:id[1], cost, enabled:true}));
  }
  return {places, routes, vertices:Object.keys(places), hub:'E', budget:30000};
})();
if (typeof module !== 'undefined') module.exports = Campus;
