// Small architectural symbols for a schematic map, in a local coordinate system.
// Each building sits at (0,0) before the map positions it at its vertex.
const Buildings = (() => {
  function rect(x,y,w,h,color,r=0) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  }
  const path = (d,color) => `<path d="${d}" fill="${color}"/>`;
  const tile = (n,draw) => Array.from({length:n},(_,i) => draw(i)).join('');
  const stone = ['#ffe8b8','#d4ac82','#fff5d5'];
  const ivory = ['#fff4d9','#d2bda8','#fffaf0'];
  const brick = ['#dc7851','#ac513f','#ffa769'];
  const dark = ['#344e65','#24394e','#63819a'];
  const slate = ['#506685','#334b69','#7794ac'];
  const blue = ['#4c94b6','#346089','#9cdeea'];
  const red = ['#b84432','#873f32','#e76a45'];
  const jade = ['#418881','#2b665e','#6cb29d'];

  function box(x,base,w,h,[front,side,top],depth=12) {
    const roof = base-h, shift = -Math.round(depth*.72);
    return rect(x,roof,w,h,front)
      +path(`M${x+w} ${roof}l${depth} ${shift}v${h}l-${depth} ${-shift}Z`,side)
      +path(`M${x} ${roof}l${depth} ${shift}h${w}l-${depth} ${-shift}Z`,top)
      +rect(x,roof,w,1.5,'#ffffff70');
  }
  function windows(x,y,columns,rows,dx=12,dy=14,w=7,h=9) {
    return tile(rows,r => tile(columns,c => {
      const a = x+c*dx, b = y+r*dy;
      return rect(a,b,w,h,'#314b62',.7)+rect(a+.8,b+2,w-1.6,h-2.3,'#6da4be')
        +rect(a,b+h,w,1.4,'#fff5da')+rect(a+1,b+2,w*.32,h-2,'#bae2ed');
    }));
  }
  function door(x,y,w=14) {
    return rect(x,y-16,w,16,'#284459')+rect(x+1,y-14,w-2,13,'#57849b')
      +rect(x+w/2-1,y-15,1.6,15,'#254457')+rect(x-2,y-18,w+4,3,'#fff3d6');
  }
  function stairs(x,w,y=25) {
    return tile(3,i => rect(x-2*i,y+i*2,w+4*i,2,i===1?'#c4b5a4':'#f4eddc'));
  }
  function lamp(x,y) {
    return rect(x,y,1.8,24,'#374f5d')+rect(x+1.8,y,14,9,'#e35c3c')+rect(x+2,y+5,13,1,'#fff9e4');
  }
  function shadow() {
    return path('M-52 26l18 -20h78l22 10 -21 16h-90Z','#2a552733');
  }
  function library() {
    return box(-50,24,86,36,stone)
      +windows(-45,-6,7,2,12,15,6,10)
      +box(-52,-12,90,5,red,14)
      +path('M-52 -17l21 -17h72l11 7 -14 10Z','#f47c4a')
      +path('M-35 -17l10 -7 37 -21 27 24 -11 5Z','#af4433')
      +box(-34,26,61,38,ivory,7)
      +rect(-30,-10,52,35,'#b68a6d')+door(-12,24,16)
      +tile(5,i => rect(-31+i*12,-10,6,35,'#fff2ce')+rect(-32+i*12,-11,8,4,'#fffbe6'))
      +rect(-36,-16,66,5,'#fffcf1')+path('M-39 -16L-4 -41 32 -16Z','#fff3d7')
      +path('M-31 -18L-4 -36 24 -18Z','#d19867')
      +path('M-41 -16L-4 -43 34 -16 32 -13 -4 -38 -39 -13Z','#b34633')
      +`<circle cx="-4" cy="-25" r="4" fill="#fff7d5"/>`+stairs(-34,61,25)+lamp(-5,-61);
  }
  function science() {
    return box(-51,24,88,34,ivory,14)+windows(-46,-3,7,2,12,13,8,8)
      +box(-52,-10,90,4,blue,14)
      +box(-33,24,36,44,stone)+windows(-29,-15,3,1,11,12,7,11)
      +door(-23,24,16)+stairs(-27,24,24)
      +box(-36,-20,43,4,slate)+rect(-30,-33,41,9,'#fcf5de')
      +path('M-32 -33a22 22 0 0 1 44 0Z','#4974a3')
      +path('M-30 -33q1 -20 22 -21Q-18 -45 -17 -33Z','#86bdd4')
      +path('M-13 -33Q-13 -49 -8 -54Q1 -47 1 -33Z','#6a99bf')
      +rect(-34,-34,48,3,'#354c69',1)+rect(-11,-60,2,6,'#365c76')
      +box(19,-18,12,7,ivory,6);
  }
  function residence() {
    return box(-49,14,42,48,brick)+windows(-45,-30,3,3,12,14)
      +box(-51,-34,46,4,red)+box(-14,24,51,61,brick,16)
      +tile(3,i => rect(-14,-24+14*i,51,2,'#ffd39e'))
      +windows(-10,-34,4,3,12,14)+box(-16,-37,55,4,red,16)
      +box(-6,-45,11,6,ivory,5)+box(16,-43,12,5,ivory,5)
      +box(-45,26,42,26,stone)+windows(-41,6,3,1,13,11,8,12)
      +box(-46,0,44,4,red)+door(4,24)+stairs(0,22);
  }
  function arts() {
    return box(-48,19,80,36,brick)+box(-49,-17,82,4,slate)
      +windows(-41,-12,6,1,12,18,7,17)
      +tile(3,i => path(`M${-49+i*27} -21l26 -20v20Z`,'#fbdfac')
        +path(`M${-49+i*27} -21l26 -20 13 -8 -27 20Z`,'#678a9f')
        +path(`M${-23+i*27} -41l13 -8v20l-13 8Z`,'#a64b36'))
      +box(-36,26,58,21,ivory)+windows(-31,9,5,1,10,12,8,14)
      +box(-38,5,62,4,red)+door(-13,26,12)+stairs(-18,22,26);
  }
  function data() {
    return box(-51,15,62,46,dark,17)+box(-53,-31,66,4,slate,17)
      +tile(4,i => rect(-45,-25+i*9,52,4,'#89dce6'))
      +box(4,20,32,48,slate,16)+box(3,-28,34,4,dark,16)
      +tile(3,i => rect(9+9*i,-24,4,38,'#233e59')+rect(10+9*i,-22,2,34,'#b1e6ec'))
      +box(-40,26,52,23,blue,10)+box(-43,3,56,4,dark,11)
      +windows(-36,8,4,1,12,14,9,14)+door(-21,26,14)+stairs(-26,24,26)
      +box(-31,-40,20,5,ivory,6)+box(16,-38,10,5,ivory,5)
      +rect(-7,-64,2.4,24,'#314961')+rect(-9,-62,6,4,'#fc774c',2)
      +path('M-13 -44l7 -16 8 16h-3l-5 -11 -4 11Z','#486479');
  }
  function union() {
    return box(-53,22,91,36,stone)+windows(-49,-7,7,2,12,14)
      +box(-55,-14,95,4,red)+path('M-55 -18l19 -14h78l10 5 -12 9Z','#f68b56')
      +box(-22,26,30,66,brick,12)+door(-14,26,15)+stairs(-21,30,26)
      +box(-24,-40,34,4,ivory,12)
      +path('M-25 -44L-1 -67 11 -44Z','#39526b')+path('M-1 -67L23 -53 11 -44Z','#273d55')
      +rect(-2,-71,2,7,'#b48038')
      +`<circle cx="-7" cy="-24" r="10.5" fill="#fff8dd" stroke="#754636" stroke-width="2"/>
        <path d="M-7 -31v7l5 3" fill="none" stroke="#3f4852" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  function gym() {
    return box(-47,21,74,31,stone,21)
      +path('M-48 -9Q-12 -56 28 -9Z','#f1f5e9')
      +path('M-49 -9Q-12 -58 29 -9L52 -25Q14 -74 -25 -25Z','#669fb8')
      +tile(5,i => `<path d="M${-48+i*5} ${-10-i*3.5}q37 -47 76 0" fill="none" stroke="#a4cfde" stroke-width="2.8"/>`)
      +windows(-40,-7,6,1,11,9,7,14)+box(-32,25,47,15,slate,10)
      +rect(-34,8,51,4,'#fff5df')+door(-16,25)+stairs(-20,23);
  }
  function music() {
    return box(-46,18,76,38,brick,16)+box(-48,-20,80,3,jade,15)
      +path('M-48 -23l24 -15h58l13 4 -15 11Z','#51a397')
      +windows(-41,-15,6,1,12,10,7,18)
      +box(-37,26,52,31,stone,12)+door(-18,26)
      +box(-40,-5,58,4,jade)+tile(2,i => rect(-31+i*34,0,6,26,'#fff7df'))
      +stairs(-29,36,26)+box(-8,-35,15,6,jade,8)
      +path('M-9 -41l13 -13 5 13Z','#418881')+path('M4 -54l11 7 -6 6Z','#27615d');
  }
  function engineering() {
    return box(-50,18,76,45,slate,18)+box(-52,-27,80,4,ivory,18)
      +tile(3,i=>rect(-47,-23+i*13,72,7,'#92d4e7'))
      +tile(7,i=>rect(-39+i*10,-24,2.3,40,'#375777'))
      +box(-35,-35,17,6,stone,6)+box(-6,-36,15,6,ivory,7)
      +box(6,25,35,38,brick)+box(4,-13,39,4,stone)
      +windows(10,-8,3,2,10,13,7,9)
      +box(-44,26,49,21,ivory)+windows(-38,9,4,1,11,10,8,12)+door(-30,26)
      +box(-45,5,51,4,slate)+stairs(-33,20,26);
  }
  function stadium() {
    return `<g transform="translate(0,-2) skewX(-18)">
      <rect x="-60" y="-33" width="118" height="65" rx="32" fill="#a3543a"/>
      <rect x="-60" y="-39" width="118" height="65" rx="32" fill="#ee9268" stroke="#fff3d0" stroke-width="3"/>
      ${tile(3,i=>`<rect x="${-56+i*4}" y="${-35+i*4}" width="${110-i*8}" height="${57-i*8}" rx="${29-i*4}" fill="none" stroke="#fff5d7" stroke-width="1"/>`)}
      <rect x="-45" y="-24" width="88" height="35" rx="18" fill="#64ae6f"/>
      <g fill="none" stroke="#faf7cb" stroke-width="1.4">
        <rect x="-32" y="-22" width="62" height="31"/><path d="M-1 -22v31M-32 -15h9V2h-9M30 -15h-9V2h9"/>
        <circle cx="-1" cy="-6" r="6"/>
      </g>
      </g>${box(-36,28,57,8,slate,8)}${lamp(-50,-50)}${lamp(36,-57)}`;
  }
  const drawings = [library,science,residence,arts,data,union,gym,music,engineering,stadium];
  return id => shadow()+drawings[id.charCodeAt(0)-65]();
})();
