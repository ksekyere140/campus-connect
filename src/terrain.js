// Everything here is scenery. Footpaths and roads are not graph edges.
const Terrain = (() => {
  const repeat = (n,f) => Array.from({length:n},(_,i) => f(i)).join('');
  function drawWay(d, w, road=false) {
    const band = (width,color,dash='') => `<path d="${d}" stroke="${color}" stroke-width="${width}" ${dash} fill="none"/>`;
    return road ? band(w+9,'#f8f4df') + band(w+2,'#b8c8b9') + band(w,'#cdd4ce')
      + band(1.8,'#fffdf0','stroke-dasharray="11 9"')
      : band(w+2,'#cfdcb9') + band(w,'#fbf4dd');
  }
  function trees() {
    // Stable, hand-placed groves keep price tags and names clear.
    const groves = [
      [27,28,7],[96,51,3],[258,24,4],[415,49,4],[561,38,4],[717,17,6],[905,40,5],[979,104,6],
      [47,130,6],[22,186,5],[63,222,3],[235,129,2],[216,213,4],[331,166,3],[377,118,2],
      [509,176,3],[473,234,3],[677,162,5],[797,205,3],[966,228,4],[840,262,2],
      [197,279,3],[246,355,4],[291,336,2],[413,277,2],[501,355,3],[571,278,3],[730,272,3],
      [796,351,3],[976,355,5],[35,378,4],[82,456,4],[216,401,2],[345,431,4],[433,523,2],
      [555,515,2],[521,414,4],[631,440,2],[807,437,2],[896,488,3],[992,453,5],
      [950,555,6],[711,555,2],[745,604,4],[553,620,4],[444,607,4],[307,582,3],[287,468,2],
      [176,622,3],[103,561,4],[642,584,4],[991,620,4],[12,476,5],[861,562,4]
    ];
    const colors=[['#5aa967','#8dc569','#c0dd81'],['#3f9665','#68b773','#9cd380'],['#4b9c6b','#7ebf7a','#a9d982'],['#7bad54','#a9cb6b','#cde37d']];
    const list=[];
    for (const [x,y,count] of groves) {
      for (let i=0;i<count;i++) {
        const a = (x+y+i*137)*Math.PI/180, r = Math.sqrt(i)*17;
        const tx = Math.round(x+Math.cos(a)*r), ty = Math.round(y+Math.sin(a)*r*.77);
        const size = .58+((x+ty+i*7)%11)*.055;
        const pine = (x+ty+i)%4===0;
        const [base,shade,light]=colors[Math.abs((ty+i)%4)];
        const crown = pine ?
          `<path d="M0 -37L-12 -6Q0 1 12 -6Z" fill="#3c905f"/><path d="M0 -37L-12 -6L-1 -4Z" fill="#6cb27a"/>
           <path d="M0 -38L-9 -16Q0 -11 9 -16Z" fill="#489d6d"/><path d="M0 -38L-9 -16L0 -14Z" fill="#86c67b"/>` :
          `<ellipse cy="-16" rx="13" ry="14" fill="${base}"/><ellipse cx="-2" cy="-19" rx="11.5" ry="11.8" fill="${shade}"/>
           <path d="M-10 -22q2 -8 11 -6" stroke="${light}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        list.push([ty,`<g transform="translate(${tx} ${ty}) scale(${size})">
          <ellipse cx="5" cy="-1" rx="14" ry="6" fill="#4f8856" opacity=".2"/>
          <rect x="-1.5" y="-11" width="3" height="12" fill="#80684a" rx="1"/>${crown}</g>`]);
      }
    }
    return list.sort((a,b)=>a[0]-b[0]).map(t=>t[1]).join('');
  }
  function water(d) {
    return `<path d="${d}" fill="#9bd5e0" stroke="#c0dbc1" stroke-width="13"/>
      <path d="${d}" fill="url(#lake)" stroke="#d5f1dc" stroke-width="5"/>`;
  }
  return () => `<defs>
    <pattern id="lake" width="53" height="30" patternUnits="userSpaceOnUse">
      <rect width="53" height="30" fill="#9cdbe3"/>
      <path d="M6 11h15M28 24h8" stroke="#c7edf0" stroke-width="2" stroke-linecap="round"/>
    </pattern>
    <pattern id="grass" width="83" height="62" patternUnits="userSpaceOnUse">
      <path d="M12 26l-2 -3m6 3l2 -4m47 26l-2 -3m5 4l2 -4" stroke="#b2d399" stroke-width="1.5"/>
      <circle cx="27" cy="55" r="1.7" fill="#ffffe6"/><circle cx="31" cy="53" r="1.2" fill="#fffede"/>
      <circle cx="48" cy="15" r="2" fill="#bbda98"/>
    </pattern>
  </defs>
  <rect width="1000" height="640" fill="#dceec9"/>
  <path d="M0 0H380Q397 96 292 145T0 218ZM613 0H1000V299Q875 165 764 155T613 0M0 437Q144 365 256 482T495 640H0ZM621 375Q758 300 1000 400V640H776Q603 496 621 375" fill="#d0e9bc"/>
  <path d="M0 330Q80 236 237 390T503 455Q654 406 766 462T1000 456V640H911Q855 523 619 552Q402 618 364 556Q196 417 0 542" fill="#d8edc0"/>
  <rect width="1000" height="640" fill="url(#grass)" opacity=".75"/>
  ${drawWay('M-10 50Q107 67 187 95T364 55T574 76Q742 163 869 98L1015 8',10)}
  ${drawWay('M109 -30Q83 61 140 126T199 317Q208 409 300 469Q384 514 386 650',11)}
  ${drawWay('M450 -10Q477 44 495 126Q520 211 593 222Q700 243 752 160Q799 86 752 -30',10)}
  ${drawWay('M-20 224Q93 258 200 247L849 241Q922 236 1020 189',11)}
  ${drawWay('M284 -10L318 180Q332 232 360 307T320 497T290 670',9)}
  ${drawWay('M661 -10Q568 191 640 301Q675 369 672 432L684 667',9)}
  ${drawWay('M1014 366Q866 365 794 459Q743 527 760 660',13)}
  ${drawWay('M-20 488Q99 341 305 397Q434 421 468 543Q511 622 594 660',12)}
  ${drawWay('M128 621Q228 570 254 525L650 483Q851 504 1011 605',10)}
  ${drawWay('M-14 303Q66 290 142 312T380 309Q496 291 568 311T921 305L1010 288',12)}
  ${drawWay('M23 -30L53 102Q79 184 69 272T85 425L140 564Q167 613 246 616L768 614Q932 614 939 508T937 294Q931 199 891 98Q873 51 898 -10',23,true)}
  ${drawWay('M-15 161Q91 179 231 171T532 154T783 165T1015 131',15,true)}
  ${drawWay('M-10 536Q126 482 203 458T447 457Q577 473 753 413T1015 448',15,true)}
  ${water('M-35 515Q4 485 37 513Q65 534 59 570Q53 598 93 595Q160 590 172 655L-35 675Z')}
  ${water('M920 -12Q921 26 955 49T1018 75L1022 -22Z')}
  <g transform="translate(480,310)"><circle r="61" fill="#f4f0d6"/><circle r="52" fill="#d0e8b4"/>
    <circle r="41" fill="#f9f7de"/><circle r="33" fill="#a8d9e3" stroke="#d4d6ba" stroke-width="3"/>
    <circle r="25" fill="none" stroke="#ccf3ec" stroke-width="2"/></g>
  <g transform="translate(739 19) rotate(-8)">
    <rect width="90" height="47" rx="4" fill="#88bf98"/>
    <g fill="#80b2bf" stroke="#edf8de" stroke-width="1.6">
      <rect x="5" y="6" width="37" height="35"/><rect x="48" y="6" width="37" height="35"/>
      <path d="M5 23h37m6 0h37M23 6v35M66 6v35"/></g>
  </g>
  ${trees()}`;
})();
