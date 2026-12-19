const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const source=require('fs').readFileSync('hook.js','utf8');
test('replace stale size chart only, preserve cover and slide count',()=>{
 const {document,MutationObserver}=require('linkedom').parseHTML('<html><body><img src="cover.jpg"><div data-original="9b9456854337e92317249830072893d4.png" style="background-image:url(9b9456854337e92317249830072893d4.png)"></div><img src="a8e9bdf98f0e3191c7bd696cc21cbc21.png"></body></html>');
 vm.runInNewContext(source.slice(source.indexOf('  function updateCharts()'),source.indexOf('  function start()'))+'updateCharts()',{document,MutationObserver});
 assert.equal(document.body.children.length,3);
 assert.equal(document.body.firstChild.src,'cover.jpg');
 assert.match(document.body.lastChild.src,/Knives39-96-102/);
 assert.match(document.querySelector('div').style.backgroundImage,/NF42-96-102/);
});
