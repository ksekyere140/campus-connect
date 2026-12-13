// Optional offline export. The original index.html is already a working site.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
function inlineStyle(file) {
  return read(file).replace(/url\("\.\.\/(fonts\/[^"]+\.ttf)"\)/g, (_,font) => {
    const bytes = fs.readFileSync(path.join(__dirname, font));
    return 'url("data:font/ttf;base64,' + bytes.toString('base64') + '")';
  });
}
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(src\/[^"]+\.css)">/g,
    (_,file) => '<style>\n' + inlineStyle(file) + '\n</style>')
  .replace(/<script src="(src\/[^"]+\.js)"><\/script>/g,
    (_,file) => '<script>\n// ' + file + '\n' + read(file) + '\n</script>')
  .replace('</head>', () => '<!--\n' + read('fonts/OFL.txt') + '\n-->\n</head>');
const out = path.join(__dirname, 'offline');
fs.mkdirSync(out, {recursive:true});
fs.writeFileSync(path.join(out,'Campus-Connect-Basic.html'),html);
console.log('Created the standalone file offline/Campus-Connect-Basic.html');
